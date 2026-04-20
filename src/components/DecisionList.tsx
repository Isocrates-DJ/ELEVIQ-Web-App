"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

type Decision = {
  id: string;
  title: string;
  summary: string;
  status: string;
  agentSlug: string;
  agentName: string;
  conversationId: string | null;
  reviewAt: string | null;
  createdAt: string;
};

export function DecisionList({ decisions }: { decisions: Decision[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  async function setStatus(id: string, status: "active" | "shipped" | "abandoned") {
    setBusyId(id);
    await fetch(`/api/decisions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setBusyId(null);
    router.refresh();
  }

  async function remove(id: string) {
    if (!confirm("Delete this decision? Agents won't reference it anymore.")) return;
    setBusyId(id);
    await fetch(`/api/decisions/${id}`, { method: "DELETE" });
    setBusyId(null);
    router.refresh();
  }

  return (
    <div className="mt-10 space-y-4">
      {decisions.map((d) => {
        const isOpen = expanded === d.id;
        const statusColor =
          d.status === "shipped"
            ? "text-accent"
            : d.status === "abandoned"
              ? "text-ink-400"
              : "text-amber-300";

        return (
          <div
            key={d.id}
            className={`rounded-xl border p-5 transition ${
              d.status === "abandoned"
                ? "border-white/5 bg-white/[0.01] opacity-60"
                : "border-white/10 bg-white/[0.02]"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-xs text-ink-400">
                  <span className="uppercase tracking-widest">{d.agentName}</span>
                  <span>·</span>
                  <span>{new Date(d.createdAt).toLocaleDateString()}</span>
                  <span>·</span>
                  <span className={`font-medium uppercase tracking-widest ${statusColor}`}>
                    {d.status}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-semibold text-ink-50">{d.title}</h3>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                {d.status !== "shipped" && (
                  <button
                    disabled={busyId === d.id}
                    onClick={() => setStatus(d.id, "shipped")}
                    className="rounded-md border border-accent/40 bg-accent/10 px-2.5 py-1 font-medium text-accent transition hover:bg-accent/20 disabled:opacity-50"
                  >
                    Mark shipped
                  </button>
                )}
                {d.status !== "active" && (
                  <button
                    disabled={busyId === d.id}
                    onClick={() => setStatus(d.id, "active")}
                    className="rounded-md border border-white/15 px-2.5 py-1 text-ink-200 transition hover:border-white/30 disabled:opacity-50"
                  >
                    Reactivate
                  </button>
                )}
                {d.status !== "abandoned" && (
                  <button
                    disabled={busyId === d.id}
                    onClick={() => setStatus(d.id, "abandoned")}
                    className="rounded-md border border-white/15 px-2.5 py-1 text-ink-300 transition hover:border-white/30 disabled:opacity-50"
                  >
                    Drop
                  </button>
                )}
                <button
                  disabled={busyId === d.id}
                  onClick={() => remove(d.id)}
                  className="rounded-md border border-red-500/30 bg-red-500/5 px-2.5 py-1 text-red-300 transition hover:bg-red-500/10 disabled:opacity-50"
                  aria-label="Delete"
                >
                  Delete
                </button>
              </div>
            </div>

            {isOpen ? (
              <div className="prose-chat mt-4 text-sm text-ink-100">
                <ReactMarkdown>{d.summary}</ReactMarkdown>
              </div>
            ) : (
              <p className="mt-3 line-clamp-3 text-sm text-ink-200">{d.summary}</p>
            )}

            <div className="mt-3 flex items-center justify-between text-xs text-ink-400">
              <button
                onClick={() => setExpanded(isOpen ? null : d.id)}
                className="text-ink-300 transition hover:text-ink-100"
              >
                {isOpen ? "Show less" : "Show more"}
              </button>
              {d.conversationId && (
                <Link
                  href={`/dashboard/agents/${d.agentSlug}?c=${d.conversationId}`}
                  className="text-accent hover:underline"
                >
                  Open conversation →
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
