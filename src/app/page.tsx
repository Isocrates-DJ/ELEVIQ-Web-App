import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { LogoMark } from "@/components/Logo";
import { AGENTS } from "@/lib/agents";

export default function HomePage() {
  return (
    <>
      <NavBar />

      <main className="relative">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/5 px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          {/* Decorative logomark bleed */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-16 hidden text-accent/[0.06] md:block"
          >
            <LogoMark className="h-[560px] w-[672px]" />
          </div>
          {/* Subtle bottom gridline */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />

          <div className="relative mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <SpecRow left="v1 · EINDHOVEN NL" right="STATUS — LIVE" accent />

              <h1 className="mt-8 text-balance text-[clamp(2.5rem,6.5vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink-50">
                Your own strategic
                <br />
                team,{" "}
                <span className="text-accent">available</span>
                <br />
                <span className="text-accent">24/7.</span>
              </h1>

              <p className="mt-8 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-200">
                Smart Systems. Real Impact. Eleviq gives you specialist AI agents — built and
                trained by us — that help you make sharper business decisions, package stronger
                offers, and build authority that actually converts.
              </p>

              <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/signup"
                  className="group inline-flex items-center justify-center gap-2 bg-accent px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-ink-950 transition hover:bg-accent-soft"
                >
                  Start your free account
                  <span aria-hidden className="transition group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 border border-white/15 px-6 py-3.5 text-sm font-medium uppercase tracking-[0.08em] text-ink-100 transition hover:border-accent/60 hover:text-accent"
                >
                  See pricing
                </Link>
              </div>
              <p className="mt-4 text-xs text-ink-400">
                No credit card for free tier. Pro at €29/mo.
              </p>
            </div>

            {/* Right column — compact stat card, echoes logo shape */}
            <div className="relative hidden md:block">
              <div className="relative ml-auto max-w-sm border border-white/10 bg-ink-900/60 p-7 backdrop-blur-sm">
                <CornerMarker />
                <div className="flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-400">
                  <span className="h-1.5 w-1.5 bg-accent" />
                  The Eleviq system
                </div>
                <ul className="mt-6 space-y-4 text-sm text-ink-200">
                  <FeatureLine label="Agents" value="3 specialists" />
                  <FeatureLine label="Memory" value="Compounding" />
                  <FeatureLine label="Context" value="Cross-agent" />
                  <FeatureLine label="Setup" value="30 seconds" />
                </ul>
                <div className="mt-7 border-t border-white/5 pt-5 text-xs leading-relaxed text-ink-400">
                  Designed in Eindhoven for founders of premium SMEs who
                  don&apos;t have time to wing it.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Agents grid */}
        <section className="border-b border-white/5 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeader eyebrow="01 — The Agents" title="Three specialists.">
              Each agent is trained on a specific discipline. No generic chatbot answers — every
              response is rooted in how premium businesses actually grow.
            </SectionHeader>

            <div className="mt-14 grid gap-px bg-white/5 md:grid-cols-3">
              {AGENTS.map((agent, idx) => (
                <AgentCard key={agent.slug} agent={agent} index={idx + 1} />
              ))}
            </div>
          </div>
        </section>

        {/* Differentiator — compounding memory */}
        <section className="border-b border-white/5 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
              <div>
                <SectionEyebrow>02 — What&apos;s different</SectionEyebrow>
                <h2 className="mt-3 text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink-50">
                  The AI that doesn&apos;t forget.
                </h2>
                <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-ink-200">
                  Most AI tools treat every chat as a blank page. Eleviq is built the opposite way.
                  Your business profile lives inside the platform — every agent reads it before you
                  type a word. Save any recommendation as a{" "}
                  <span className="font-medium text-ink-50">Decision</span> and all future
                  conversations reference it.
                </p>
                <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink-300">
                  Month one: sharper than ChatGPT. Month six: not even close.
                </p>
              </div>

              <div className="grid gap-px bg-white/5">
                <Pillar
                  index="A"
                  title="Business Profile"
                  desc="Fill in once. Every agent knows your company, stage, ICP, pricing, and positioning from message one."
                />
                <Pillar
                  index="B"
                  title="Decisions Log"
                  desc="Save recommendations that matter. Track which you shipped. Agents build on your past calls."
                />
                <Pillar
                  index="C"
                  title="Cross-agent context"
                  desc="The Marketing agent knows the offer your Offer Architect just built. No silos."
                />
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-b border-white/5 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              eyebrow="03 — How it works"
              title="Built for founders who don't have time to learn prompt engineering."
            />

            <div className="mt-14 grid gap-px bg-white/5 md:grid-cols-3">
              {[
                {
                  n: "01",
                  t: "Sign up in 30 seconds",
                  d: "Email and password. No credit card to start. You're in.",
                },
                {
                  n: "02",
                  t: "Pick an agent",
                  d: "Each one is tuned for a specific job — strategy, offers, marketing. Just start typing.",
                },
                {
                  n: "03",
                  t: "Get answers that actually help",
                  d: "Not generic AI slop. Opinionated, specific, and rooted in how premium businesses grow.",
                },
              ].map((s) => (
                <div
                  key={s.n}
                  className="group relative bg-ink-950 p-8 transition hover:bg-ink-900/80"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-[2.75rem] font-semibold leading-none tracking-tight text-accent tabular-nums">
                      {s.n}
                    </span>
                    <span
                      aria-hidden
                      className="h-2 w-2 bg-white/10 transition group-hover:bg-accent"
                    />
                  </div>
                  <div className="mt-8 text-lg font-semibold leading-tight tracking-tight text-ink-50">
                    {s.t}
                  </div>
                  <div className="mt-2 max-w-[34ch] text-sm leading-relaxed text-ink-300">
                    {s.d}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden px-6 py-28">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-40 top-1/2 -translate-y-1/2 text-accent/[0.05]"
          >
            <LogoMark className="h-[520px] w-[624px]" />
          </div>

          <div className="relative mx-auto max-w-3xl border border-white/10 bg-ink-900/40 p-10 md:p-14">
            <CornerMarker />
            <SectionEyebrow>04 — The move</SectionEyebrow>
            <h2 className="mt-3 text-balance text-[clamp(1.875rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-50">
              Stop guessing. Start shipping.
            </h2>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-200">
              Every week you spend winging strategy or content is a week your competitors are
              compounding. Get your own specialist team for less than one hour of consulting.
            </p>
            <Link
              href="/signup"
              className="mt-9 inline-flex items-center gap-2 bg-accent px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-ink-950 transition hover:bg-accent-soft"
            >
              Start free — upgrade anytime
              <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-12">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3 text-ink-400">
              <span className="h-6 w-[29px] text-accent/80">
                <LogoMark className="h-full w-full" />
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.2em]">
                Eleviq — Smart Systems. Real Impact.
              </span>
            </div>
            <div className="text-xs text-ink-500">
              © {new Date().getFullYear()} · Eindhoven, NL · All rights reserved.
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

function SpecRow({
  left,
  right,
  accent = false,
}: {
  left: string;
  right: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-400">
      <span className="flex items-center gap-2">
        {accent ? <span className="h-1.5 w-1.5 bg-accent" /> : null}
        {left}
      </span>
      <span aria-hidden className="h-px flex-1 bg-white/10" />
      <span>{right}</span>
    </div>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-accent">
      <span className="h-1.5 w-1.5 bg-accent" />
      {children}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-end md:gap-16">
      <div>
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <h2 className="mt-3 text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink-50">
          {title}
        </h2>
      </div>
      {children ? (
        <p className="max-w-[48ch] text-base leading-relaxed text-ink-300 md:pb-2">{children}</p>
      ) : null}
    </div>
  );
}

function CornerMarker() {
  return (
    <>
      <span
        aria-hidden
        className="absolute left-0 top-0 h-3 w-3 border-l border-t border-accent/60"
      />
      <span
        aria-hidden
        className="absolute right-0 top-0 h-3 w-3 border-r border-t border-accent/60"
      />
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-accent/60"
      />
      <span
        aria-hidden
        className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent/60"
      />
    </>
  );
}

function FeatureLine({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex items-baseline gap-3">
      <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-500">
        {label}
      </span>
      <span aria-hidden className="h-px flex-1 translate-y-[-2px] bg-white/10" />
      <span className="font-medium text-ink-50">{value}</span>
    </li>
  );
}

function AgentCard({
  agent,
  index,
}: {
  agent: { slug: string; name: string; tagline: string; description: string };
  index: number;
}) {
  const num = String(index).padStart(2, "0");
  return (
    <Link
      href={`/chat/${agent.slug}`}
      className="group relative block bg-ink-950 p-8 transition hover:bg-ink-900/70"
    >
      {/* Giant stencil numeral behind content */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-4 select-none text-[7rem] font-semibold leading-none tracking-tighter text-white/[0.03] tabular-nums transition group-hover:text-accent/10"
      >
        {num}
      </span>

      {/* Top marker */}
      <div className="flex items-center justify-between">
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink-500">
          Agent · {num}
        </span>
        <span
          aria-hidden
          className="h-2 w-2 bg-white/10 transition group-hover:bg-accent"
        />
      </div>

      <div className="relative mt-12">
        <h3 className="text-xl font-semibold leading-tight tracking-tight text-ink-50">
          {agent.name}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-accent">{agent.tagline}</p>
        <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-ink-300">
          {agent.description}
        </p>
      </div>

      <div className="relative mt-8 flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-400 transition group-hover:text-accent">
        Open agent
        <span aria-hidden className="transition group-hover:translate-x-0.5">
          →
        </span>
      </div>
    </Link>
  );
}

function Pillar({ index, title, desc }: { index: string; title: string; desc: string }) {
  return (
    <div className="group bg-ink-950 p-6 transition hover:bg-ink-900/70">
      <div className="flex items-center gap-3">
        <span className="flex h-6 w-6 items-center justify-center border border-accent/40 text-[0.7rem] font-semibold text-accent transition group-hover:border-accent group-hover:bg-accent group-hover:text-ink-950">
          {index}
        </span>
        <span className="text-sm font-semibold tracking-tight text-ink-50">{title}</span>
      </div>
      <p className="mt-3 max-w-[52ch] pl-9 text-sm leading-relaxed text-ink-300">{desc}</p>
    </div>
  );
}
