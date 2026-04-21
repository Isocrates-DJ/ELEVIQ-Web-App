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
    <div className="mt-10 grid gap-px bg-white/5">
      {decisions.map((d, i) => {
        const isOpen = expanded === d.id;
        const statusColor =
          d.status === "shipped"
            ? "text-accent"
            : d.status === "abandoned"
              ? "text-ink-500"
              : "text-amber-300";
        const statusDot =
          d.status === "shipped"
            ? "bg-accent"
            : d.status === "abandoned"
              ? "bg-ink-500"
              : "bg-amber-300";
        const num = String(i + 1).padStart(3, "0");

        return (
          <div
            key={d.id}
            className={`relative bg-ink-950 p-6 transition ${
              d.status === "abandoned" ? "opacity-50" : "hover:bg-ink-900/60"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-500">
                  <span className="tabular-nums text-ink-400">D-{num}</span>
                  <span aria-hidden>·</span>
                  <span>{d.agentName}</span>
                  <span aria-hidden>·</span>
                  <span className="tabular-nums">
                    {new Date(d.createdAt).toLocaleDateString()}
                  </span>
                  <span className={`flex items-center gap-1.5 ${statusColor}`}>
                    <span aria-hidden className={`h-1.5 w-1.5 ${statusDot}`} />
                    {d.status}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold tracking-tight text-ink-50">
                  {d.title}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[0.7rem] font-medium uppercase tracking-[0.12em]">
                {d.status !== "shipped" && (
                  <button
                    disabled={busyId === d.id}
                    onClick={() => setStatus(d.id, "shipped")}
                    className="border border-accent/40 bg-accent/10 px-3 py-1.5 text-accent transition hover:bg-accent/20 disabled:opacity-50"
                  >
                    Mark shipped
                  </button>
                )}
                {d.status !== "active" && (
                  <button
                    disabled={busyId === d.id}
                    onClick={() => setStatus(d.id, "active")}
                    className="border border-white/15 px-3 py-1.5 text-ink-200 transition hover:border-white/30 disabled:opacity-50"
                  >
                    Reactivate
                  </button>
                )}
                {d.status !== "abandoned" && (
                  <button
                    disabled={busyId === d.id}
                    onClick={() => setStatus(d.id, "abandoned")}
                    className="border border-white/15 px-3 py-1.5 text-ink-300 transition hover:border-white/30 disabled:opacity-50"
                  >
                    Drop
                  </button>
                )}
                <button
                  disabled={busyId === d.id}
                  onClick={() => remove(d.id)}
                  className="border border-red-500/30 bg-red-500/5 px-3 py-1.5 text-red-300 transition hover:bg-red-500/10 disabled:opacity-50"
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

            <div className="mt-4 flex items-center justify-between gap-3 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-ink-500">
              <button
                onClick={() => setExpanded(isOpen ? null : d.id)}
                className="transition hover:text-ink-100"
              >
                {isOpen ? "Show less" : "Show more"}
              </button>
              {d.conversationId && (
                <Link
                  href={`/dashboard/agents/${d.agentSlug}?c=${d.conversationId}`}
                  className="text-accent transition hover:text-accent-soft"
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
