import Link from "next/link";
import { NavBar } from "@/components/NavBar";

const PLANS = [
  {
    name: "Free",
    price: "€0",
    cadence: "forever",
    blurb: "Try the platform. See the quality.",
    features: [
      "5 messages per month",
      "Access to all 3 agents",
      "Unlimited conversation history",
    ],
    cta: { label: "Start free", href: "/signup" },
    featured: false,
  },
  {
    name: "Pro",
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
      <main className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-widest text-accent">Pricing</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink-50 md:text-5xl">
              Less than one hour of consulting.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-ink-200">
              A premium strategy call costs €150+. Eleviq Pro gives you 100 conversations a month,
              across three specialists, for €29.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-8 ${
                  plan.featured
                    ? "border-accent/40 bg-gradient-to-b from-accent/10 to-transparent shadow-glow"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <h2 className="text-xl font-semibold text-ink-50">{plan.name}</h2>
                  {plan.featured && (
                    <span className="rounded-full bg-accent/20 px-2.5 py-1 text-xs font-medium text-accent">
                      Recommended
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-semibold text-ink-50">{plan.price}</span>
                  <span className="text-sm text-ink-300">{plan.cadence}</span>
                </div>
                <p className="mt-2 text-sm text-ink-300">{plan.blurb}</p>

                <ul className="mt-6 space-y-3 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2 text-ink-200">
                      <Check />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.cta.href}
                  className={`mt-8 block rounded-md py-2.5 text-center text-sm font-semibold transition ${
                    plan.featured
                      ? "bg-accent text-ink-950 hover:bg-accent-soft"
                      : "border border-white/15 text-ink-100 hover:border-white/30 hover:bg-white/5"
                  }`}
                >
                  {plan.cta.label}
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-ink-400">
            Questions? Email <a href="mailto:hello@eleviq.com" className="text-accent hover:underline">hello@eleviq.com</a>
          </p>
        </div>
      </main>
    </>
  );
}

function Check() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 011.42-1.42L8.5 12.08l6.79-6.79a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}
