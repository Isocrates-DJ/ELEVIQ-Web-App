import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getAgentBySlug } from "@/lib/agents";
import { DecisionList } from "@/components/DecisionList";

export default async function DecisionsPage() {
  const user = await requireUser();
  const decisions = await prisma.decision.findMany({
    where: { userId: user.id },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
  });

  const enriched = decisions.map((d) => ({
    id: d.id,
    title: d.title,
    summary: d.summary,
    status: d.status,
    agentSlug: d.agentSlug,
    agentName: getAgentBySlug(d.agentSlug)?.name ?? d.agentSlug,
    conversationId: d.conversationId,
    reviewAt: d.reviewAt ? d.reviewAt.toISOString() : null,
    createdAt: d.createdAt.toISOString(),
  }));

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm uppercase tracking-widest text-accent">Decisions log</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
            Your compounding playbook.
          </h1>
          <p className="mt-3 max-w-2xl text-ink-300">
            Every recommendation you save from an agent lands here. The agents reference these
            decisions in future chats — so instead of re-explaining, the advice just gets sharper.
          </p>
        </div>
      </div>

      {decisions.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
          <h2 className="text-lg font-semibold text-ink-50">No decisions yet.</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-300">
            When an agent gives you a recommendation worth acting on, hit{" "}
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-ink-100">Save as decision</span>{" "}
            under its reply. It'll appear here and inform every future conversation.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-block rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-accent-soft"
          >
            Start a conversation
          </Link>
        </div>
      ) : (
        <DecisionList decisions={enriched} />
      )}
    </div>
  );
}
