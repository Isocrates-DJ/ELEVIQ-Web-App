"use client";

import { useState } from "react";
import Link from "next/link";
import { AGENTS } from "@/lib/agents";

type Tier = "free" | "pro" | "builder";

type LibraryAgent = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  status: "available" | "pro" | "builder" | "coming-soon";
  capabilities: string[];
  accentHex: string;
};

const PREMIUM_AGENTS: LibraryAgent[] = [
  {
    slug: "operations-automation",
    name: "Operations & Automation Advisor",
    tagline: "Build systems that run without you.",
    description:
      "Design workflows, write SOPs, and automate the repetitive work eating your margin. Stop being the bottleneck in your own business.",
    category: "Operations",
    status: "pro",
    capabilities: ["SOP writing", "Workflow design", "Tool stack advice", "Delegation frameworks"],
    accentHex: "#34d399",
  },
  {
    slug: "client-success",
    name: "Client Success Manager",
    tagline: "Turn clients into long-term revenue.",
    description:
      "Onboarding sequences, retention plays, and upsell timing. Keep your best clients happy and growing — without adding headcount.",
    category: "Operations",
    status: "pro",
    capabilities: ["Onboarding flows", "Churn prevention", "Upsell scripts", "NPS strategy"],
    accentHex: "#f59e0b",
  },
  {
    slug: "investor-pitch",
    name: "Investor & Pitch Coach",
    tagline: "Tell a story investors fund.",
    description:
      "Structure your pitch deck, sharpen your narrative, and prepare for the hard questions. From first deck to term sheet conversations.",
    category: "Growth",
    status: "builder",
    capabilities: ["Pitch structure", "Financial storytelling", "Q&A prep", "Deck review"],
    accentHex: "#a78bfa",
  },
  {
    slug: "team-hiring",
    name: "Team & Hiring Strategist",
    tagline: "Build the team your vision needs.",
    description:
      "Know who to hire next, write job posts that attract A-players, and build a culture that retains them. Scale without the chaos.",
    category: "Operations",
    status: "builder",
    capabilities: ["Hiring plans", "Job descriptions", "Interview frameworks", "Culture design"],
    accentHex: "#fb7185",
  },
  {
    slug: "product-roadmap",
    name: "Product & Roadmap Advisor",
    tagline: "Ship what matters most.",
    description:
      "Prioritise features, validate ideas fast, and keep your product aligned to real customer value. Coming soon.",
    category: "Product",
    status: "coming-soon",
    capabilities: ["Feature prioritisation", "User story mapping", "Roadmap planning", "Market fit testing"],
    accentHex: "#38bdf8",
  },
  {
    slug: "legal-compliance",
    name: "Legal & Compliance Navigator",
    tagline: "Protect what you're building.",
    description:
      "Contracts, terms, GDPR basics, and risk management — plain language, no jargon. Coming soon.",
    category: "Legal",
    status: "coming-soon",
    capabilities: ["Contract review", "GDPR guidance", "Terms of service", "Risk assessment"],
    accentHex: "#94a3b8",
  },
];

const AVAILABLE_AGENTS: LibraryAgent[] = AGENTS.map((a) => ({
  slug: a.slug,
  name: a.name,
  tagline: a.tagline,
  description: a.description,
  category:
    a.slug === "business-strategy"
      ? "Strategy"
      : a.slug === "offer-architect"
      ? "Revenue"
      : a.slug === "marketing-content"
      ? "Marketing"
      : a.slug === "finance-profit-optimizer"
      ? "Finance"
      : "Sales",
  status: "available" as const,
  capabilities: [],
  accentHex: "#22c55e",
}));

const ALL_LIBRARY: LibraryAgent[] = [...AVAILABLE_AGENTS, ...PREMIUM_AGENTS];

type Filter = "all" | "available" | "pro" | "builder" | "coming-soon";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All agents" },
  { id: "available", label: "Available now" },
  { id: "pro", label: "Pro" },
  { id: "builder", label: "Builder" },
  { id: "coming-soon", label: "Coming soon" },
];

function canAccess(status: LibraryAgent["status"], tier: Tier): boolean {
  if (status === "available") return true;
  if (status === "pro") return tier === "pro" || tier === "builder";
  if (status === "builder") return tier === "builder";
  return false;
}

function StatusBadge({ status, tier }: { status: LibraryAgent["status"]; tier: Tier }) {
  const accessible = canAccess(status, tier);
  if (status === "available")
    return (
      <span className="inline-flex items-center gap-1.5 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        Available
      </span>
    );
  if (status === "coming-soon")
    return (
      <span className="inline-flex items-center gap-1.5 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink-500">
        <span className="h-1.5 w-1.5 rounded-full bg-ink-600" />
        Coming soon
      </span>
    );
  if (accessible)
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-[0.62rem] font-medium uppercase tracking-[0.18em] ${
          status === "builder" ? "text-violet-400" : "text-accent"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${status === "builder" ? "bg-violet-400" : "bg-accent"}`} />
        {status === "builder" ? "Builder" : "Pro"} · Unlocked
      </span>
    );
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[0.62rem] font-medium uppercase tracking-[0.18em] ${
        status === "builder" ? "text-violet-400/60" : "text-accent/60"
      }`}
    >
      <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="5" width="8" height="6" rx="0.5" />
        <path d="M4 5V3.5a2 2 0 014 0V5" />
      </svg>
      Requires {status === "builder" ? "Builder" : "Pro"}
    </span>
  );
}

function AgentCard({
  agent,
  tier,
  idx,
  activeWorkspaceId,
}: {
  agent: LibraryAgent;
  tier: Tier;
  idx: number;
  activeWorkspaceId: string | null;
}) {
  const accessible = canAccess(agent.status, tier);
  const isComingSoon = agent.status === "coming-soon";
  const num = String(idx + 1).padStart(2, "0");

  const cardBody = (
    <div
      className={`group relative flex h-full flex-col bg-ink-950 p-7 transition ${
        accessible && !isComingSoon
          ? "hover:bg-ink-900/70 cursor-pointer"
          : "opacity-70 cursor-default"
      }`}
    >
      {/* Ghost number */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-5 top-3 select-none text-[5.5rem] font-semibold leading-none tracking-tighter text-white/[0.025] tabular-nums transition group-hover:text-accent/[0.07]"
      >
        {num}
      </span>

      {/* Top row */}
      <div className="flex items-center justify-between">
        <span className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ink-500">
          {agent.category} · {num}
        </span>
        <span
          aria-hidden
          className={`h-2 w-2 transition ${
            accessible && !isComingSoon ? "bg-white/10 group-hover:bg-accent" : "bg-white/5"
          }`}
        />
      </div>

      {/* Status */}
      <div className="mt-5">
        <StatusBadge status={agent.status} tier={tier} />
      </div>

      {/* Content */}
      <div className="relative mt-4 flex-1">
        <h2 className="text-base font-semibold leading-tight tracking-tight text-ink-50">
          {agent.name}
        </h2>
        <p className="mt-1 text-sm font-medium text-accent">{agent.tagline}</p>
        <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-ink-300">
          {agent.description}
        </p>

        {agent.capabilities.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {agent.capabilities.map((cap) => (
              <span
                key={cap}
                className="border border-white/8 bg-white/[0.025] px-2 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.12em] text-ink-500"
              >
                {cap}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="mt-6 flex items-center justify-between">
        {isComingSoon ? (
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-ink-600">
            Notify me when available
          </span>
        ) : accessible ? (
          <span className="flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-400 transition group-hover:text-accent">
            Start conversation
            <span aria-hidden className="transition group-hover:translate-x-0.5">
              →
            </span>
          </span>
        ) : (
          <Link
            href="/pricing"
            onClick={(e) => e.stopPropagation()}
            className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-accent/60 transition hover:text-accent"
          >
            Upgrade to unlock →
          </Link>
        )}

        {activeWorkspaceId && accessible && !isComingSoon && (
          <span className="text-[0.6rem] font-medium uppercase tracking-[0.12em] text-ink-600 transition group-hover:text-ink-400">
            Workspace ready
          </span>
        )}
      </div>
    </div>
  );

  if (accessible && !isComingSoon) {
    return (
      <Link href={`/dashboard/agents/${agent.slug}`} className="block h-full">
        {cardBody}
      </Link>
    );
  }
  return <div className="h-full">{cardBody}</div>;
}

export function AgentLibraryGrid({
  tier,
  activeWorkspaceId,
}: {
  tier: Tier;
  activeWorkspaceId: string | null;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered =
    filter === "all"
      ? ALL_LIBRARY
      : ALL_LIBRARY.filter((a) => a.status === filter);

  return (
    <div className="mt-10">
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-1 border-b border-white/5 pb-5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-3.5 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.15em] transition ${
              filter === f.id
                ? "bg-accent text-ink-950"
                : "border border-white/10 text-ink-400 hover:border-white/20 hover:text-ink-200"
            }`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto self-center text-[0.65rem] text-ink-600">
          {filtered.length} agent{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Grid */}
      <div className="mt-px grid gap-px bg-white/5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((agent) => (
          <AgentCard
            key={agent.slug}
            agent={agent}
            tier={tier}
            idx={ALL_LIBRARY.indexOf(agent)}
            activeWorkspaceId={activeWorkspaceId}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-8 py-16 text-center text-sm text-ink-500">
          No agents in this category yet.
        </div>
      )}
    </div>
  );
}
