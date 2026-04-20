import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getUsage } from "@/lib/rate-limit";
import { AGENTS } from "@/lib/agents";
import { prisma } from "@/lib/db";
import { profileCompletenessPct } from "@/lib/context";

export default async function DashboardPage() {
  const user = await requireUser();
  const [usage, profile, decisionCount] = await Promise.all([
    getUsage(user.id, user.isPro),
    prisma.businessProfile.findUnique({ where: { userId: user.id } }),
    prisma.decision.count({ where: { userId: user.id, status: { not: "abandoned" } } }),
  ]);
  const profilePct = profileCompletenessPct(profile);
  const greeting = user.name ? `Welcome back, ${user.name.split(" ")[0]}.` : "Welcome back.";

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-widest text-accent">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
            {greeting}
          </h1>
          <p className="mt-2 text-ink-300">Pick an agent and get to work.</p>
        </div>
        {!user.isPro && (
          <Link
            href="/pricing"
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-accent-soft"
          >
            Upgrade to Pro
          </Link>
        )}
      </div>

      {/* Stat cards */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {/* Usage */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-ink-400">
            <span>Messages this month</span>
            <span>
              {usage.periodEnd.toLocaleDateString(undefined, { month: "short", day: "numeric" })}
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold text-ink-50">{usage.used}</span>
            <span className="text-sm text-ink-400">/ {usage.limit}</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-soft transition-all"
              style={{ width: `${Math.min(100, (usage.used / Math.max(1, usage.limit)) * 100)}%` }}
            />
          </div>
        </div>

        {/* Profile completeness */}
        <Link
          href="/dashboard/profile"
          className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/25"
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-ink-400">
            <span>Business profile</span>
            <span className="text-ink-300 transition group-hover:text-accent">Edit →</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold text-ink-50">{profilePct}%</span>
            <span className="text-sm text-ink-400">complete</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-soft transition-all"
              style={{ width: `${profilePct}%` }}
            />
          </div>
        </Link>

        {/* Decisions */}
        <Link
          href="/dashboard/decisions"
          className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/25"
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-ink-400">
            <span>Decisions saved</span>
            <span className="text-ink-300 transition group-hover:text-accent">Open log →</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold text-ink-50">{decisionCount}</span>
            <span className="text-sm text-ink-400">
              {decisionCount === 1 ? "recommendation" : "recommendations"}
            </span>
          </div>
          <p className="mt-3 text-xs text-ink-400">
            Your agents reference these in every future chat.
          </p>
        </Link>
      </div>

      {/* Profile nudge */}
      {profilePct < 50 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/30 bg-accent/5 p-5">
          <div className="max-w-xl">
            <h3 className="text-base font-semibold text-ink-50">
              Fill in your business profile first.
            </h3>
            <p className="mt-1 text-sm text-ink-300">
              Takes 3 minutes. Every agent will know your business instantly — no more re-explaining
              yourself in each chat. This is the single biggest lever for better answers.
            </p>
          </div>
          <Link
            href="/dashboard/profile"
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-accent-soft"
          >
            Complete profile
          </Link>
        </div>
      )}

      {/* Agent cards */}
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {AGENTS.map((agent) => (
          <Link
            key={agent.slug}
            href={`/dashboard/agents/${agent.slug}`}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b ${agent.accentClass} to-transparent p-6 transition hover:border-white/25 hover:shadow-glow`}
          >
            <div className="flex h-full flex-col">
              <div>
                <h2 className="text-lg font-semibold text-ink-50">{agent.name}</h2>
                <p className="mt-1 text-sm font-medium text-accent">{agent.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-200">{agent.description}</p>
              </div>
              <div className="mt-6 flex items-center text-sm font-medium text-accent">
                Start a conversation
                <svg
                  className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden
                >
                  <path
                    fillRule="evenodd"
                    d="M7.21 14.77a.75.75 0 01.02-1.06L10.64 10 7.23 6.29a.75.75 0 111.08-1.04l3.95 4.25a.75.75 0 010 1.04l-3.95 4.25a.75.75 0 01-1.1.02z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {!user.isPro && (
        <div className="mt-10 rounded-2xl border border-accent/30 bg-accent/5 p-6">
          <h3 className="text-lg font-semibold text-ink-50">You're on the Free plan</h3>
          <p className="mt-1 text-sm text-ink-300">
            Free accounts get {process.env.FREE_MONTHLY_MESSAGE_LIMIT ?? 5} messages/month to test
            the quality. Upgrade to Pro for {process.env.PRO_MONTHLY_MESSAGE_LIMIT ?? 100}{" "}
            messages/month across all agents.
          </p>
          <Link
            href="/pricing"
            className="mt-4 inline-block rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-accent-soft"
          >
            See Pro pricing
          </Link>
        </div>
      )}
    </div>
  );
}
