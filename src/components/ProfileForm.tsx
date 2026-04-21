"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Profile = {
  businessName: string;
  oneLiner: string;
  whatYouSell: string;
  idealClient: string;
  stage: string;
  monthlyRevenue: string;
  positioning: string;
  topChallenges: string;
  goals90Days: string;
  additionalContext: string;
};

const STAGES = [
  "Pre-revenue / just launching",
  "First clients (under €2k/mo)",
  "Growing (€2–10k/mo)",
  "Stable base (€10–25k/mo)",
  "Scaling (€25k+/mo)",
];

const REVENUE_BANDS = [
  "Under €2k",
  "€2k–5k",
  "€5k–10k",
  "€10k–25k",
  "€25k–50k",
  "€50k+",
  "Prefer not to say",
];

export function ProfileForm({ initial }: { initial: Profile }) {
  const router = useRouter();
  const [data, setData] = useState<Profile>(initial);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof Profile>(key: K, value: Profile[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaving(false);
    if (!res.ok) {
      const d = await res.json().catch(() => ({ error: "Something went wrong." }));
      setError(d.error ?? "Something went wrong.");
      return;
    }
    setSavedAt(new Date());
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-6">
      <Field label="Business name" hint="What's it called?">
        <input
          value={data.businessName}
          onChange={(e) => update("businessName", e.target.value)}
          className={inputCls}
          placeholder="Acme Studio"
        />
      </Field>

      <Field label="One-liner" hint="What do you do, in one sentence?">
        <input
          value={data.oneLiner}
          onChange={(e) => update("oneLiner", e.target.value)}
          className={inputCls}
          placeholder="We help dental clinics fill their calendar with local SEO + AI follow-ups."
        />
      </Field>

      <Field label="What you sell" hint="Services, products, retainers, projects. Be specific on pricing if you can.">
        <textarea
          rows={3}
          value={data.whatYouSell}
          onChange={(e) => update("whatYouSell", e.target.value)}
          className={inputCls}
          placeholder="3-month SEO retainer at €1,500/mo · one-off site rebuilds €3–5k · AI receptionist setup €2k + €99/mo"
        />
      </Field>

      <Field label="Ideal client" hint="Who actually buys? Industry, size, role, pain.">
        <textarea
          rows={3}
          value={data.idealClient}
          onChange={(e) => update("idealClient", e.target.value)}
          className={inputCls}
          placeholder="Owner-operated dental clinics in NL, 2–5 chairs, tired of paying Google Ads without tracking ROI."
        />
      </Field>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Current stage" hint="Roughly where you are.">
          <select
            value={data.stage}
            onChange={(e) => update("stage", e.target.value)}
            className={inputCls}
          >
            <option value="">Select…</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Monthly revenue band" hint="Rough. Only you see this.">
          <select
            value={data.monthlyRevenue}
            onChange={(e) => update("monthlyRevenue", e.target.value)}
            className={inputCls}
          >
            <option value="">Select…</option>
            {REVENUE_BANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Positioning" hint="What makes you different? Why you vs. alternatives?">
        <textarea
          rows={3}
          value={data.positioning}
          onChange={(e) => update("positioning", e.target.value)}
          className={inputCls}
          placeholder="Boutique, not a big agency. One operator, AI-native, reports in Dutch, fixed-price not hourly."
        />
      </Field>

      <Field label="Top challenges right now" hint="What's actually broken or stuck?">
        <textarea
          rows={3}
          value={data.topChallenges}
          onChange={(e) => update("topChallenges", e.target.value)}
          className={inputCls}
          placeholder="Discovery calls don't convert to proposals. Retainer churn after 3 months. Too much time on content, not enough inbound."
        />
      </Field>

      <Field label="Goals for the next 90 days" hint="What does success look like by summer?">
        <textarea
          rows={3}
          value={data.goals90Days}
          onChange={(e) => update("goals90Days", e.target.value)}
          className={inputCls}
          placeholder="Close 3 new retainers · ship the new pricing page · get to €8k MRR"
        />
      </Field>

      <Field label="Anything else the agents should know?" hint="Context that doesn't fit above.">
        <textarea
          rows={3}
          value={data.additionalContext}
          onChange={(e) => update("additionalContext", e.target.value)}
          className={inputCls}
          placeholder="Solo operator, 25 hrs/week available. Don't recommend hiring yet."
        />
      </Field>

      <div className="flex items-center justify-between border-t border-white/5 pt-6">
        <div className="text-sm">
          {error && <span className="text-red-300">{error}</span>}
          {!error && savedAt && (
            <span className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-accent">
              <span className="h-1.5 w-1.5 bg-accent" />
              Saved at {savedAt.toLocaleTimeString()}
            </span>
          )}
        </div>
        <button
          type="submit"
          disabled={saving}
          className="bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-950 transition hover:bg-accent-soft disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save profile →"}
        </button>
      </div>
    </form>
  );
}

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
      <span className="block text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-300">
        {label}
      </span>
      {hint && <span className="mb-2 mt-1 block text-xs text-ink-500">{hint}</span>}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const inputCls =
  "w-full border border-white/10 bg-ink-900 px-3.5 py-2.5 text-ink-50 outline-none transition focus:border-accent/60 focus:ring-1 focus:ring-accent/30";
