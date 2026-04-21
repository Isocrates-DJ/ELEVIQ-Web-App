"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useLocale } from "./LocaleProvider";

type Message = { role: "user" | "assistant"; content: string };

type Props = {
  agentSlug: string;
  agentName: string;
  agentTagline: string;
  starters: string[];
  initialConversationId: string | null;
  initialMessages: Message[];
  initialInput?: string;
  isPro: boolean;
  usage: { used: number; limit: number };
};

export function ChatWindow({
  agentSlug,
  agentName,
  agentTagline,
  starters,
  initialConversationId,
  initialMessages,
  initialInput = "",
  isPro,
  usage,
}: Props) {
  const router = useRouter();
  const { tr } = useLocale();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [conversationId, setConversationId] = useState<string | null>(initialConversationId);
  const [input, setInput] = useState(initialInput);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setMessages(initialMessages);
    setConversationId(initialConversationId);
    setError(null);
  }, [initialConversationId, initialMessages]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text: string) {
    if (!text.trim() || isStreaming) return;
    setError(null);
    setIsStreaming(true);

    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg, { role: "assistant", content: "" }]);
    setInput("");

    try {
      const res = await fetch(`/api/chat/${agentSlug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, conversationId }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: tr.chat.genericError }));
        setError(data.error ?? tr.chat.genericError);
        setMessages((prev) => prev.slice(0, -1));
        setIsStreaming(false);
        return;
      }

      if (!res.body) {
        setError(tr.chat.streamingUnsupported);
        setIsStreaming(false);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let newConvId: string | null = null;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split("\n\n");
        buffer = events.pop() ?? "";

        for (const raw of events) {
          const line = raw.trim();
          if (!line.startsWith("data:")) continue;
          const json = line.slice(5).trim();
          if (!json) continue;
          try {
            const evt = JSON.parse(json);
            if (evt.type === "start") {
              newConvId = evt.conversationId;
            } else if (evt.type === "delta") {
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                if (!last || last.role !== "assistant") return prev;
                return [
                  ...prev.slice(0, -1),
                  { ...last, content: last.content + evt.text },
                ];
              });
            } else if (evt.type === "error") {
              setError(evt.message ?? tr.chat.agentError);
            }
          } catch {
            // ignore parse errors
          }
        }
      }

      if (newConvId && newConvId !== conversationId) {
        setConversationId(newConvId);
        const url = new URL(window.location.href);
        url.searchParams.set("c", newConvId);
        window.history.replaceState(null, "", url.toString());
        router.refresh();
      } else {
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : tr.chat.networkError);
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsStreaming(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  const quotaExhausted = usage.used >= usage.limit;
  const proLimit = process.env.NEXT_PUBLIC_PRO_LIMIT ?? 100;

  return (
    <div className="flex h-full flex-col">
      {/* Mobile header */}
      <div className="flex items-center justify-between border-b border-white/5 px-6 py-3 md:hidden">
        <div>
          <div className="text-sm font-semibold text-ink-50">{agentName}</div>
          <div className="text-xs text-accent">{agentTagline}</div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 md:px-10">
        <div className="mx-auto max-w-3xl">
          {messages.length === 0 ? (
            <EmptyState
              agentName={agentName}
              agentTagline={agentTagline}
              starters={starters}
              onPick={(s) => {
                setInput(s);
                textareaRef.current?.focus();
              }}
            />
          ) : (
            <div className="space-y-6">
              {messages.map((m, i) => (
                <MessageBubble
                  key={i}
                  role={m.role}
                  content={m.content}
                  streaming={isStreaming && i === messages.length - 1 && m.role === "assistant"}
                  canSave={
                    m.role === "assistant" &&
                    !!conversationId &&
                    !(isStreaming && i === messages.length - 1)
                  }
                  agentSlug={agentSlug}
                  conversationId={conversationId}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Composer */}
      <div className="border-t border-white/5 px-4 py-4 md:px-10 md:py-5">
        <div className="mx-auto max-w-3xl">
          {error && (
            <div className="mb-3 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
              {error}
              {!isPro && error.toLowerCase().includes("upgrade") && (
                <>
                  {" "}
                  <a href="/pricing" className="underline">
                    {tr.common.seeProPricing}
                  </a>
                </>
              )}
            </div>
          )}

          {quotaExhausted && !error && (
            <div className="mb-3 rounded-md border border-accent/30 bg-accent/5 px-3 py-2 text-sm text-ink-200">
              {tr.chat.quotaExhausted(usage.limit)}{" "}
              {!isPro && (
                <a href="/pricing" className="font-medium text-accent underline">
                  {tr.chat.upgradeCta(proLimit)}
                </a>
              )}
            </div>
          )}

          <form onSubmit={onSubmit} className="relative">
            <textarea
              ref={textareaRef}
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              disabled={isStreaming || quotaExhausted}
              placeholder={
                quotaExhausted
                  ? tr.chat.quotaPlaceholder
                  : tr.chat.placeholder(agentName)
              }
              className="w-full resize-none rounded-xl border border-white/10 bg-ink-900 px-4 py-3 pr-14 text-ink-50 outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!input.trim() || isStreaming || quotaExhausted}
              className="absolute bottom-2.5 right-2.5 rounded-md bg-accent px-3.5 py-1.5 text-sm font-semibold text-ink-950 transition hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isStreaming ? tr.chat.sending : tr.chat.send}
            </button>
          </form>

          <div className="mt-2 flex justify-between text-[0.7rem] text-ink-500">
            <span>
              {usage.used}/{usage.limit} {tr.chat.messagesThisMonth}
            </span>
            <span>
              {isPro ? tr.chat.pro : tr.chat.free} {tr.chat.plan}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyState({
  agentName,
  agentTagline,
  starters,
  onPick,
}: {
  agentName: string;
  agentTagline: string;
  starters: string[];
  onPick: (s: string) => void;
}) {
  const { tr } = useLocale();
  return (
    <div className="mx-auto max-w-2xl py-12 text-center animate-fade-in">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-deep shadow-glow">
        <span className="text-xl font-bold text-ink-950">E</span>
      </div>
      <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink-50">{agentName}</h2>
      <p className="mt-1 text-sm text-accent">{agentTagline}</p>
      <p className="mx-auto mt-4 max-w-md text-sm text-ink-300">{tr.chat.emptyIntro}</p>

      <div className="mt-8 grid gap-2.5 text-left">
        {starters.map((s) => (
          <button
            key={s}
            onClick={() => onPick(s)}
            className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-ink-200 transition hover:border-accent/40 hover:bg-white/[0.05] hover:text-ink-50"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function MessageBubble({
  role,
  content,
  streaming,
  canSave,
  agentSlug,
  conversationId,
}: {
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
  canSave?: boolean;
  agentSlug?: string;
  conversationId?: string | null;
}) {
  if (role === "user") {
    return (
      <div className="flex justify-end animate-fade-in">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-accent/15 border border-accent/20 px-4 py-2.5 text-[0.95rem] text-ink-50">
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 animate-fade-in">
      <div className="mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-deep">
        <span className="text-[0.65rem] font-bold text-ink-950">E</span>
      </div>
      <div className="prose-chat min-w-0 flex-1 text-[0.95rem] text-ink-100">
        {content ? (
          <ReactMarkdown>{content}</ReactMarkdown>
        ) : streaming ? (
          <span className="inline-flex gap-1">
            <Dot />
            <Dot delay="0.15s" />
            <Dot delay="0.3s" />
          </span>
        ) : null}
        {streaming && content && (
          <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-accent align-middle" />
        )}
        {canSave && content && agentSlug && conversationId && (
          <SaveDecisionButton
            summary={content}
            agentSlug={agentSlug}
            conversationId={conversationId}
          />
        )}
      </div>
    </div>
  );
}

function SaveDecisionButton({
  summary,
  agentSlug,
  conversationId,
}: {
  summary: string;
  agentSlug: string;
  conversationId: string;
}) {
  const { tr } = useLocale();
  const [state, setState] = useState<"idle" | "editing" | "saving" | "saved">("idle");
  const [title, setTitle] = useState("");

  function open() {
    const firstLine = summary
      .replace(/[#*>`]/g, "")
      .split("\n")
      .find((l) => l.trim().length > 0)
      ?.trim()
      .slice(0, 80) ?? tr.chat.untitled;
    setTitle(firstLine);
    setState("editing");
  }

  async function save() {
    if (!title.trim()) return;
    setState("saving");
    const res = await fetch("/api/decisions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        agentSlug,
        conversationId,
        title: title.trim(),
        summary,
      }),
    });
    setState(res.ok ? "saved" : "idle");
    if (res.ok) setTimeout(() => setState("idle"), 2500);
  }

  if (state === "saved") {
    return (
      <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-accent">
        ✓ {tr.chat.savedToLog}
      </div>
    );
  }

  if (state === "editing" || state === "saving") {
    return (
      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-2">
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={tr.chat.titlePlaceholder}
          className="min-w-0 flex-1 rounded-md border border-white/10 bg-ink-900 px-2.5 py-1.5 text-xs text-ink-50 outline-none focus:border-accent/50"
        />
        <button
          onClick={save}
          disabled={state === "saving" || !title.trim()}
          className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-ink-950 transition hover:bg-accent-soft disabled:opacity-50"
        >
          {state === "saving" ? tr.chat.saving : tr.chat.save}
        </button>
        <button
          onClick={() => setState("idle")}
          className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-ink-300 transition hover:border-white/25"
        >
          {tr.chat.cancel}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={open}
      className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-ink-300 transition hover:border-accent/40 hover:text-ink-100"
    >
      <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
        <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-3-5 3V4z" />
      </svg>
      {tr.chat.saveAsDecision}
    </button>
  );
}

function Dot({ delay = "0s" }: { delay?: string }) {
  return (
    <span
      className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent"
      style={{ animationDelay: delay }}
    />
  );
}
