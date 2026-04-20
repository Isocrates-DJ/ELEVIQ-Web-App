import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getAgentBySlug } from "@/lib/agents";
import { getUsage } from "@/lib/rate-limit";
import { ChatWindow } from "@/components/ChatWindow";

type PageProps = {
  params: { slug: string };
  searchParams: { c?: string; starter?: string };
};

export default async function AgentChatPage({ params, searchParams }: PageProps) {
  const user = await requireUser();
  const agent = getAgentBySlug(params.slug);
  if (!agent) notFound();

  const [conversations, usage, initialConversation] = await Promise.all([
    prisma.conversation.findMany({
      where: { userId: user.id, agentSlug: agent.slug },
      orderBy: { updatedAt: "desc" },
      take: 30,
    }),
    getUsage(user.id, user.isPro),
    searchParams.c
      ? prisma.conversation.findFirst({
          where: { id: searchParams.c, userId: user.id, agentSlug: agent.slug },
          include: { messages: { orderBy: { createdAt: "asc" } } },
        })
      : Promise.resolve(null),
  ]);

  return (
    <div className="mx-auto flex h-[calc(100vh-4rem)] max-w-7xl">
      {/* Sidebar */}
      <aside className="hidden w-72 flex-shrink-0 flex-col border-r border-white/5 px-4 py-6 md:flex">
        <Link
          href="/dashboard"
          className="mb-4 flex items-center gap-1.5 text-xs text-ink-400 transition hover:text-ink-100"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path
              fillRule="evenodd"
              d="M12.79 5.23a.75.75 0 01-.02 1.06L9.36 10l3.4 3.71a.75.75 0 11-1.08 1.04l-3.95-4.25a.75.75 0 010-1.04l3.95-4.25a.75.75 0 011.1-.02z"
              clipRule="evenodd"
            />
          </svg>
          All agents
        </Link>
        <div className="mb-5">
          <h2 className="text-base font-semibold text-ink-50">{agent.name}</h2>
          <p className="mt-0.5 text-xs text-accent">{agent.tagline}</p>
        </div>

        <Link
          href={`/dashboard/agents/${agent.slug}`}
          className="mb-4 flex items-center justify-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] py-2 text-sm font-medium text-ink-100 transition hover:border-white/25 hover:bg-white/[0.06]"
        >
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path
              fillRule="evenodd"
              d="M10 4a.75.75 0 01.75.75v4.5h4.5a.75.75 0 010 1.5h-4.5v4.5a.75.75 0 01-1.5 0v-4.5h-4.5a.75.75 0 010-1.5h4.5v-4.5A.75.75 0 0110 4z"
              clipRule="evenodd"
            />
          </svg>
          New conversation
        </Link>

        <div className="mb-2 px-2 text-[0.7rem] font-medium uppercase tracking-widest text-ink-400">
          History
        </div>
        <div className="flex-1 space-y-1 overflow-y-auto">
          {conversations.length === 0 && (
            <p className="px-2 text-xs text-ink-400">Nothing yet. Start a conversation.</p>
          )}
          {conversations.map((c) => {
            const isActive = c.id === searchParams.c;
            return (
              <Link
                key={c.id}
                href={`/dashboard/agents/${agent.slug}?c=${c.id}`}
                className={`block truncate rounded-md px-2.5 py-2 text-sm transition ${
                  isActive
                    ? "bg-white/10 text-ink-50"
                    : "text-ink-300 hover:bg-white/5 hover:text-ink-100"
                }`}
              >
                {c.title ?? "Untitled conversation"}
              </Link>
            );
          })}
        </div>
      </aside>

      {/* Chat */}
      <div className="flex min-w-0 flex-1 flex-col">
        <ChatWindow
          agentSlug={agent.slug}
          agentName={agent.name}
          agentTagline={agent.tagline}
          starters={agent.exampleStarters}
          initialConversationId={initialConversation?.id ?? null}
          initialMessages={
            initialConversation?.messages.map((m) => ({
              role: m.role as "user" | "assistant",
              content: m.content,
            })) ?? []
          }
          initialInput={!initialConversation ? (searchParams.starter ?? "") : ""}
          isPro={user.isPro}
          usage={{ used: usage.used, limit: usage.limit }}
        />
      </div>
    </div>
  );
}
