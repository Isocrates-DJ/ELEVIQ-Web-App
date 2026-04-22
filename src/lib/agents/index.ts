export type AgentConfig = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accentClass: string;
  promptFile: string;
  exampleStarters: string[];
};

export const AGENTS: AgentConfig[] = [
  {
    slug: "business-strategy",
    name: "Business Strategy Advisor",
    tagline: "Sharper decisions, faster.",
    description:
      "Your on-demand strategic co-pilot for pricing, positioning, offers, and growth calls. Ask the hard directional questions — get opinionated answers with tradeoffs and an execution plan.",
    accentClass: "from-emerald-400/20 to-cyan-400/10",
    promptFile: "business-strategy-advisor.md",
    exampleStarters: [
      "Should I niche down to one industry or stay broad?",
      "I'm considering raising my retainer from €499 to €750 — walk me through it.",
      "I have 3 warm leads — which one should I prioritize this week?",
    ],
  },
  {
    slug: "offer-architect",
    name: "Offer Architect",
    tagline: "Package what you sell so it sells.",
    description:
      "Turn your services into offers that are clear, desirable, and easy to buy. Bring a rough idea, a vague service menu, or a broken pricing page — leave with a structured premium offer.",
    accentClass: "from-violet-400/20 to-fuchsia-400/10",
    promptFile: "offer-architect.md",
    exampleStarters: [
      "Help me turn 'AI consulting' into a real productized offer.",
      "My retainer feels fuzzy — rebuild it with a clear promise.",
      "Design a 30-day diagnostic offer I can sell for €1,500.",
    ],
  },
  {
    slug: "marketing-content",
    name: "Marketing & Content Strategist",
    tagline: "Content that signals competence.",
    description:
      "LinkedIn posts, newsletters, and campaign ideas that premium SME buyers actually respect. No hustle-bro energy. Anchored to pillars, awareness levels, and a real sales funnel.",
    accentClass: "from-amber-400/20 to-orange-400/10",
    promptFile: "marketing-content-strategist.md",
    exampleStarters: [
      "Give me 5 LinkedIn hook options about AI for SMEs.",
      "Plan my content for the next 2 weeks — 3 posts/week.",
      "Turn this rough draft into a sharp LinkedIn post: [paste]",
    ],
  },
  {
    slug: "finance-profit-optimizer",
    name: "Finance & Profit Optimizer",
    tagline: "Charge right. Keep more. Grow steady.",
    description:
      "A financial advisor for pricing, margins, recurring revenue, and profit decisions. No spreadsheet theatre — just the few numbers that actually change what you do next.",
    accentClass: "from-sky-400/20 to-blue-400/10",
    promptFile: "finance-profit-optimizer.md",
    exampleStarters: [
      "Am I charging enough for my retainer? Here's the scope: [paste]",
      "Should my monthly revenue target be €10k or €15k?",
      "Which of my packages is actually the most profitable?",
    ],
  },
  {
    slug: "sales-growth-engine",
    name: "Sales Growth Engine",
    tagline: "More qualified conversations, more closed deals.",
    description:
      "Diagnose the real bottleneck in your funnel and get ready-to-send scripts, DMs, and follow-ups. Premium sales without agency-hustle energy.",
    accentClass: "from-rose-400/20 to-pink-400/10",
    promptFile: "sales-growth-engine.md",
    exampleStarters: [
      "My pipeline is dry — what do I do this week?",
      "Rewrite this LinkedIn DM so it actually books a call: [paste]",
      "How do I handle 'send me more info' without losing the deal?",
    ],
  },
];

export function getAgentBySlug(slug: string): AgentConfig | undefined {
  return AGENTS.find((a) => a.slug === slug);
}
