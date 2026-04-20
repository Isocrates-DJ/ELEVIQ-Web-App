"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Logo } from "@/components/Logo";
import { AGENTS } from "@/lib/agents";

type ProfileStep = {
  oneLiner: string;
  whatYouSell: string;
  idealClient: string;
  topChallenges: string;
};

type Props = {
  firstName: string | null;
  initial: ProfileStep;
};

const STEPS = [
  { n: 1, title: "Your business" },
  { n: 2, title: "Meet the agents" },
  { n: 3, title: "Start working" },
];

export function OnboardingFlow({ firstName, initial }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<ProfileStep>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recommendedAgent = useMemo(() => recommendAgent(profile), [profile]);

  async function saveProfile(next: number) {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    setBusy(false);
    if (!res.ok) {
      const d = await res.json().catch(() => ({ error: "Something went wrong." }));
      setError(d.error ?? "Something went wrong.");
      return;
    }
    setStep(next);
  }

  async function finish(agentSlug: string, starter?: string) {
    setBusy(true);
    await fetch("/api/onboarding/complete", { method: "POST" });
    const url = new URL(`/dashboard/agents/${agentSlug}`, window.location.origin);
    if (starter) url.searchParams.set("starter", starter);
    router.push(url.pathname + url.search);
    router.refresh();
  }

  async function skip() {
    await fetch("/api/onboarding/complete", { method: "POST" });
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-white/5 px-6 py-5">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Logo />
          <button
            onClick={skip}
            className="text-sm text-ink-400 transition hover:text-ink-100"
          >
            Skip for now →
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10 md:py-16">
        {/* Progress */}
        <ol className="mb-12 flex items-center justify-center gap-3 text-xs">
          {STEPS.map((s, i) => {
            const active = s.n === step;
            const done = s.n < step;
            return (
              <li key={s.n} className="flex items-center gap-3">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold transition ${
                    active
                      ? "border-accent bg-accent text-ink-950"
                      : done
                        ? "border-accent/60 bg-accent/20 text-accent"
                        : "border-white/15 text-ink-400"
                  }`}
                >
                  {done ? "✓" : s.n}
                </div>
                <span
                  className={`hidden font-medium uppercase tracking-widest md:inline ${
                    active ? "text-ink-50" : done ? "text-accent" : "text-ink-400"
                  }`}
                >
                  {s.title}
                </span>
                {i < STEPS.length - 1 && (
                  <div
                    className={`h-px w-6 transition md:w-10 ${
                      done ? "bg-accent" : "bg-white/10"
                    }`}
                  />
                )}
              </li>
            );
          })}
        </ol>

        {step === 1 && (
          <StepOne
            firstName={firstName}
            profile={profile}
            setProfile={setProfile}
            busy={busy}
            error={error}
            onContinue={() => saveProfile(2)}
          />
        )}

        {step === 2 && (
          <StepTwo
            recommendedSlug={recommendedAgent.slug}
            recommendedReason={recommendedAgent.reason}
            onBack={() => setStep(1)}
            onContinue={() => setStep(3)}
          />
        )}

        {step === 3 && (
          <StepThree
            recommendedSlug={recommendedAgent.slug}
            recommendedReason={recommendedAgent.reason}
            busy={busy}
            onBack={() => setStep(2)}
            onFinish={finish}
          />
        )}

        <div className="mt-10 text-center text-xs text-ink-500">
          Everything you enter stays private to your workspace.
        </div>
      </main>
    </div>
  );
}

function StepOne({
  firstName,
  profile,
  setProfile,
  busy,
  error,
  onContinue,
}: {
  firstName: string | null;
  profile: ProfileStep;
  setProfile: (p: ProfileStep) => void;
  busy: boolean;
  error: string | null;
  onContinue: () => void;
}) {
  const canContinue = profile.oneLiner.trim().length > 0 || profile.whatYouSell.trim().length > 0;

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
        {firstName ? `Welcome, ${firstName}.` : "Welcome."}
      </h1>
      <p className="mt-3 text-ink-300">
        Two minutes now saves you hours later. The agents read this before every answer — the more
        specific, the sharper the advice. You can expand it anytime from your profile.
      </p>

      <div className="mt-8 space-y-5">
        <Field
          label="What does your business do? (one sentence)"
          hint="Plain language. How you'd describe it at a dinner."
        >
          <input
            value={profile.oneLiner}
            onChange={(e) => setProfile({ ...profile, oneLiner: e.target.value })}
            className={inputCls}
            placeholder="We help dental clinics fill their calendar with local SEO + AI follow-ups."
          />
        </Field>

        <Field
          label="What do you sell?"
          hint="Services, products, retainers, projects — with prices if you can."
        >
          <textarea
            rows={3}
            value={profile.whatYouSell}
            onChange={(e) => setProfile({ ...profile, whatYouSell: e.target.value })}
            className={inputCls}
            placeholder="3-month SEO retainer at €1,500/mo · one-off site rebuilds €3–5k · AI receptionist setup €2k + €99/mo"
          />
        </Field>

        <Field label="Who's your ideal client?" hint="Industry, size, role, pain.">
          <textarea
            rows={2}
            value={profile.idealClient}
            onChange={(e) => setProfile({ ...profile, idealClient: e.target.value })}
            className={inputCls}
            placeholder="Owner-operated dental clinics in NL, 2–5 chairs, tired of paying Google Ads without tracking ROI."
          />
        </Field>

        <Field
          label="What's the biggest thing you're wrestling with right now?"
          hint="This helps us recommend the right agent to start with."
        >
          <textarea
            rows={2}
            value={profile.topChallenges}
            onChange={(e) => setProfile({ ...profile, topChallenges: e.target.value })}
            className={inputCls}
            placeholder="Discovery calls aren't converting. Pricing feels fuzzy. Content gets no inbound."
          />
        </Field>
      </div>

      {error && (
        <div className="mt-4 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="mt-8 flex items-center justify-end">
        <button
          onClick={onContinue}
          disabled={busy || !canContinue}
          className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? "Saving…" : "Continue →"}
        </button>
      </div>
    </div>
  );
}

function StepTwo({
  recommendedSlug,
  recommendedReason,
  onBack,
  onContinue,
}: {
  recommendedSlug: string;
  recommendedReason: string;
  onBack: () => void;
  onContinue: () => void;
}) {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
        Meet your specialists.
      </h1>
      <p className="mt-3 text-ink-300">
        Three agents, each tuned for a different discipline. Pick whichever fits the problem —
        they share context, so nothing gets lost between them.
      </p>

      <div className="mt-8 space-y-4">
        {AGENTS.map((a) => {
          const isRecommended = a.slug === recommendedSlug;
          return (
            <div
              key={a.slug}
              className={`relative overflow-hidden rounded-2xl border p-6 transition ${
                isRecommended
                  ? "border-accent/50 bg-gradient-to-br from-accent/10 to-transparent shadow-glow"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              {isRecommended && (
                <div className="absolute right-5 top-5 rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-widest text-accent">
                  Recommended for you
                </div>
              )}
              <h3 className="text-lg font-semibold text-ink-50">{a.name}</h3>
              <p className="mt-1 text-sm font-medium text-accent">{a.tagline}</p>
              <p className="mt-3 text-sm text-ink-200">{a.description}</p>
              {isRecommended && (
                <p className="mt-3 text-xs italic text-ink-300">Why: {recommendedReason}</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-sm text-ink-300 transition hover:text-ink-100"
        >
          ← Back
        </button>
        <button
          onClick={onContinue}
          className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-accent-soft"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}

function StepThree({
  recommendedSlug,
  recommendedReason,
  busy,
  onBack,
  onFinish,
}: {
  recommendedSlug: string;
  recommendedReason: string;
  busy: boolean;
  onBack: () => void;
  onFinish: (slug: string, starter?: string) => void;
}) {
  const recommended = AGENTS.find((a) => a.slug === recommendedSlug)!;
  const [starter, setStarter] = useState(recommended.exampleStarters[0]);

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
        Write your first question.
      </h1>
      <p className="mt-3 text-ink-300">
        Start with something you're actually stuck on. The{" "}
        <span className="font-semibold text-ink-50">{recommended.name}</span> looks like the right
        fit — <span className="text-ink-400">{recommendedReason.toLowerCase()}</span>.
      </p>

      <div className="mt-8 rounded-2xl border border-accent/30 bg-gradient-to-b from-accent/5 to-transparent p-6">
        <div className="text-xs font-medium uppercase tracking-widest text-accent">
          {recommended.name}
        </div>
        <div className="mt-1 text-sm text-ink-300">{recommended.tagline}</div>

        <textarea
          rows={4}
          value={starter}
          onChange={(e) => setStarter(e.target.value)}
          className="mt-5 w-full rounded-lg border border-white/10 bg-ink-900 px-4 py-3 text-ink-50 outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
        />

        <div className="mt-3">
          <div className="text-xs uppercase tracking-widest text-ink-400">Or try one of these</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {recommended.exampleStarters.map((s) => (
              <button
                key={s}
                onClick={() => setStarter(s)}
                className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1.5 text-xs text-ink-200 transition hover:border-accent/40 hover:text-ink-50"
              >
                {s.length > 50 ? s.slice(0, 50) + "…" : s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="text-sm text-ink-300 transition hover:text-ink-100"
        >
          ← Back
        </button>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-sm text-ink-300 transition hover:text-ink-100"
          >
            Just go to the dashboard
          </Link>
          <button
            onClick={() => onFinish(recommended.slug, starter.trim() || undefined)}
            disabled={busy}
            className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-accent-soft disabled:opacity-50"
          >
            {busy ? "Starting…" : "Start my first chat →"}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- recommendation logic -------------------------------------------------

function recommendAgent(profile: ProfileStep): { slug: string; reason: string } {
  const text =
    `${profile.topChallenges} ${profile.whatYouSell} ${profile.idealClient}`.toLowerCase();

  const offerKeywords =
    /(offer|package|pricing|price|productiz|retainer|bundle|tier|proposal|fuzzy|unclear)/;
  const marketingKeywords =
    /(content|post|linkedin|newsletter|inbound|lead|audience|visibility|authority|engagement|reach)/;
  const strategyKeywords =
    /(niche|position|growth|scale|hir|margin|decision|direction|strategy|compet)/;

  if (offerKeywords.test(text)) {
    return {
      slug: "offer-architect",
      reason:
        "Your challenges mention offers, pricing, or packaging — the Offer Architect is built for that.",
    };
  }
  if (marketingKeywords.test(text)) {
    return {
      slug: "marketing-content",
      reason:
        "You mentioned content or inbound — the Marketing & Content Strategist is the right fit.",
    };
  }
  if (strategyKeywords.test(text)) {
    return {
      slug: "business-strategy",
      reason:
        "Your situation looks directional — the Business Strategy Advisor handles positioning, scaling, and big calls.",
    };
  }
  return {
    slug: "business-strategy",
    reason:
      "When the question is broad, start with Business Strategy — it'll hand you off if another agent is a better fit.",
  };
}

// --- bits -----------------------------------------------------------------

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-ink-100">{label}</span>
      {hint && <span className="mb-1.5 block text-xs text-ink-400">{hint}</span>}
      <div className="mt-1">{children}</div>
    </label>
  );
}

const inputCls =
  "w-full rounded-md border border-white/10 bg-ink-900 px-3 py-2.5 text-ink-50 outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/20";
