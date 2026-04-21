import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { LogoMark } from "@/components/Logo";

const PLANS = [
  {
    name: "Free",
    code: "F-00",
    price: "€0",
    cadence: "forever",
    blurb: "Try the platform. See the quality.",
    features: ["5 messages per month", "Access to all 3 agents", "Unlimited conversation history"],
    cta: { label: "Start free", href: "/signup" },
    featured: false,
  },
  {
    name: "Pro",
    code: "P-01",
    price: "€29",
    cadence: "per month",
    blurb: "For operators who actually ship.",
    features: [
      "100 messages per month",
      "Access to all 3 agents",
      "Priority model (Claude Sonnet 4.6)",
      "Full conversation history",
      "New agents added at no extra cost",
    ],
    cta: { label: "Upgrade to Pro", href: "/signup" },
    featured: true,
  },
];

export default function PricingPage() {
  return (
    <>
      <NavBar />
      <main className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-0 text-accent/[0.04]"
        >
          <LogoMark className="h-[520px] w-[624px]" />
        </div>

        <section className="relative px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-accent">
                <span className="h-1.5 w-1.5 bg-accent" />
                Pricing · 2 plans
              </div>
              <h1 className="mt-3 text-balance text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink-50">
                Less than one hour of consulting.
              </h1>
              <p className="mt-5 max-w-xl text-ink-200">
                A premium strategy call costs €150+. Eleviq Pro gives you 100 conversations a
                month, across three specialists, for €29.
              </p>
            </div>

            <div className="mt-14 grid gap-px bg-white/5 md:grid-cols-2">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative bg-ink-950 p-8 md:p-10 ${plan.featured ? "bg-ink-900/70" : ""}`}
                >
                  {plan.featured && <CornerMarker />}

                  <div className="flex items-center justify-between text-[0.7rem] font-medium uppercase tracking-[0.22em]">
                    <span className={plan.featured ? "text-accent" : "text-ink-400"}>
                      {plan.code} — {plan.name}
                    </span>
                    {plan.featured && (
                      <span className="flex items-center gap-1.5 text-accent">
                        <span className="h-1.5 w-1.5 bg-accent" />
                        Recommended
                      </span>
                    )}
                  </div>

                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="text-5xl font-semibold tracking-[-0.03em] text-ink-50 tabular-nums">
                      {plan.price}
                    </span>
                    <span className="text-sm text-ink-400">{plan.cadence}</span>
                  </div>
                  <p className="mt-3 text-sm text-ink-300">{plan.blurb}</p>

                  <div className="mt-8 h-px bg-white/10" />

                  <ul className="mt-6 space-y-3 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-ink-200">
                        <span
                          aria-hidden
                          className="mt-[0.45rem] h-1.5 w-1.5 flex-shrink-0 bg-accent"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={plan.cta.href}
                    className={`mt-10 block py-3 text-center text-sm font-semibold uppercase tracking-[0.1em] transition ${
                      plan.featured
                        ? "bg-accent text-ink-950 hover:bg-accent-soft"
                        : "border border-white/15 text-ink-100 hover:border-accent/60 hover:text-accent"
                    }`}
                  >
                    {plan.cta.label} →
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-4 text-xs text-ink-400">
              <span aria-hidden className="h-px flex-1 bg-white/10" />
              <span className="uppercase tracking-[0.18em]">
                Questions?{" "}
                <a href="mailto:hello@eleviq.com" className="text-accent hover:underline">
                  hello@eleviq.com
                </a>
              </span>
              <span aria-hidden className="h-px flex-1 bg-white/10" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function CornerMarker() {
  return (
    <>
      <span aria-hidden className="absolute left-0 top-0 h-3 w-3 border-l border-t border-accent/60" />
      <span aria-hidden className="absolute right-0 top-0 h-3 w-3 border-r border-t border-accent/60" />
      <span aria-hidden className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-accent/60" />
      <span aria-hidden className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent/60" />
    </>
  );
}
