export type Locale = "en" | "nl";

export const LOCALES: Locale[] = ["en", "nl"];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "eleviq_locale";

const dict = {
  en: {
    common: {
      upgradeToPro: "Upgrade to Pro",
      seeProPricing: "See Pro pricing",
      loading: "Loading…",
    },
    chat: {
      send: "Send",
      sending: "…",
      placeholder: (agent: string) =>
        `Ask the ${agent}…  (Enter to send, Shift+Enter for newline)`,
      quotaPlaceholder: "Monthly quota reached.",
      quotaExhausted: (limit: number) => `You've used all ${limit} messages this month.`,
      upgradeCta: (limit: number | string) => `Upgrade to Pro for ${limit} per month.`,
      genericError: "Something went wrong.",
      streamingUnsupported: "Streaming not supported.",
      networkError: "Network error.",
      agentError: "The agent hit an error.",
      messagesThisMonth: "messages this month",
      pro: "Pro",
      free: "Free",
      plan: "plan",
      emptyIntro:
        "Ask anything. The more context you give — your business, what you're wrestling with, what you've tried — the sharper the answer.",
      saveAsDecision: "Save as decision",
      savedToLog: "Saved to your decisions log",
      titlePlaceholder: "Short title for this decision…",
      untitled: "Untitled decision",
      save: "Save",
      saving: "Saving…",
      cancel: "Cancel",
    },
    dashboard: {
      kicker: "Dashboard",
      welcomeBack: (name: string) => `Welcome back, ${name}.`,
      welcomeBackAnon: "Welcome back.",
      intro: "Pick an agent and get to work.",
      messagesThisMonth: "Messages this month",
      businessProfile: "Business profile",
      edit: "Edit →",
      complete: "complete",
      decisionsSaved: "Decisions saved",
      openLog: "Open log →",
      recommendation: "recommendation",
      recommendations: "recommendations",
      decisionsFooter: "Your agents reference these in every future chat.",
      profileNudgeTitle: "Fill in your business profile first.",
      profileNudgeBody:
        "Takes 3 minutes. Every agent will know your business instantly — no more re-explaining yourself in each chat. This is the single biggest lever for better answers.",
      completeProfile: "Complete profile",
      startConversation: "Start a conversation",
      freePlanTitle: "You're on the Free plan",
      freePlanBody: (free: number | string, pro: number | string) =>
        `Free accounts get ${free} messages/month to test the quality. Upgrade to Pro for ${pro} messages/month across all agents.`,
    },
    agents: {
      allAgents: "All agents",
      agentLabel: "Agent",
      newConversation: "New conversation",
      runPlaybook: "Run a playbook",
      history: "History",
      noHistory: "Nothing yet. Start a conversation.",
      untitledConversation: "Untitled conversation",
    },
    decisions: {
      kicker: (count: number) => `Decisions log · ${count}`,
      headline: "Your compounding playbook.",
      intro:
        "Every recommendation you save from an agent lands here. The agents reference these decisions in future chats — so instead of re-explaining, the advice just gets sharper.",
      emptyKicker: "Empty · 0 decisions",
      emptyTitle: "No decisions yet.",
      emptyBodyBefore: "When an agent gives you a recommendation worth acting on, hit",
      emptyBodyAfter:
        "under its reply. It'll appear here and inform every future conversation.",
      startConversation: "Start a conversation →",
    },
    playbooks: {
      kicker: (count: number) => `Playbooks · ${count}`,
      headline: "Proven workflows, not blank pages.",
      intro:
        "Each playbook is a structured sequence of prompts the agents have been tuned to answer well. Pick one, follow the steps, get to the outcome. Stop staring at a cursor.",
      filterAudience: "Filter · audience",
      steps: (n: number, min: number) => `${n} steps · ~${min} min`,
      runPlaybook: "Run this playbook",
      missingPlaybook: "Missing a playbook?",
      requestOne: "Request one →",
    },
    profile: {
      kicker: "Business profile · input",
      headline: "Teach the agents about your business.",
      intro:
        "Fill this in once. Every agent will know your business instantly — no more re-explaining yourself in each chat. The more specific, the sharper the advice.",
    },
    auth: {
      loginKicker: "Returning operator",
      loginHeadline: "Welcome back",
      loginIntro: "Log in to your Eleviq workspace.",
      email: "Email",
      password: "Password",
      loginSubmit: "Log in →",
      loginSubmitting: "Logging in…",
      noAccount: "No account?",
      createOne: "Create one",
      signupKicker: "New account",
      signupHeadline: "Create your account",
      signupIntro: "Start free — 5 messages included. Upgrade to Pro anytime.",
      nameLabel: "Your name (optional)",
      passwordLabel: "Password (min 8 characters)",
      signupSubmit: "Create account →",
      signupSubmitting: "Creating…",
      hasAccount: "Already have an account?",
      logIn: "Log in",
      genericError: "Something went wrong.",
    },
  },
  nl: {
    common: {
      upgradeToPro: "Upgrade naar Pro",
      seeProPricing: "Bekijk Pro prijzen",
      loading: "Laden…",
    },
    chat: {
      send: "Versturen",
      sending: "…",
      placeholder: (agent: string) =>
        `Vraag de ${agent}…  (Enter om te versturen, Shift+Enter voor een nieuwe regel)`,
      quotaPlaceholder: "Maandlimiet bereikt.",
      quotaExhausted: (limit: number) =>
        `Je hebt deze maand alle ${limit} berichten gebruikt.`,
      upgradeCta: (limit: number | string) => `Upgrade naar Pro voor ${limit} per maand.`,
      genericError: "Er is iets misgegaan.",
      streamingUnsupported: "Streaming wordt niet ondersteund.",
      networkError: "Netwerkfout.",
      agentError: "De agent liep tegen een fout aan.",
      messagesThisMonth: "berichten deze maand",
      pro: "Pro",
      free: "Gratis",
      plan: "abonnement",
      emptyIntro:
        "Vraag gerust alles. Hoe meer context je geeft — je bedrijf, waar je mee worstelt, wat je al hebt geprobeerd — hoe scherper het antwoord.",
      saveAsDecision: "Bewaar als beslissing",
      savedToLog: "Opgeslagen in je beslissingenlogboek",
      titlePlaceholder: "Korte titel voor deze beslissing…",
      untitled: "Beslissing zonder titel",
      save: "Opslaan",
      saving: "Opslaan…",
      cancel: "Annuleren",
    },
    dashboard: {
      kicker: "Dashboard",
      welcomeBack: (name: string) => `Welkom terug, ${name}.`,
      welcomeBackAnon: "Welkom terug.",
      intro: "Kies een agent en ga aan de slag.",
      messagesThisMonth: "Berichten deze maand",
      businessProfile: "Bedrijfsprofiel",
      edit: "Bewerken →",
      complete: "compleet",
      decisionsSaved: "Beslissingen opgeslagen",
      openLog: "Open logboek →",
      recommendation: "aanbeveling",
      recommendations: "aanbevelingen",
      decisionsFooter: "Je agents gebruiken deze als referentie in elke volgende chat.",
      profileNudgeTitle: "Vul eerst je bedrijfsprofiel in.",
      profileNudgeBody:
        "Duurt 3 minuten. Elke agent kent dan direct je bedrijf — geen eindeloze herhaling meer in elke chat. Dit is de grootste hefboom voor betere antwoorden.",
      completeProfile: "Profiel voltooien",
      startConversation: "Start een gesprek",
      freePlanTitle: "Je zit op het Gratis abonnement",
      freePlanBody: (free: number | string, pro: number | string) =>
        `Gratis accounts krijgen ${free} berichten/maand om de kwaliteit te testen. Upgrade naar Pro voor ${pro} berichten/maand bij alle agents.`,
    },
    agents: {
      allAgents: "Alle agents",
      agentLabel: "Agent",
      newConversation: "Nieuw gesprek",
      runPlaybook: "Voer een playbook uit",
      history: "Geschiedenis",
      noHistory: "Nog niets. Start een gesprek.",
      untitledConversation: "Naamloos gesprek",
    },
    decisions: {
      kicker: (count: number) => `Beslissingenlogboek · ${count}`,
      headline: "Jouw samengesteld draaiboek.",
      intro:
        "Elke aanbeveling die je opslaat van een agent komt hier terecht. De agents raadplegen deze beslissingen in toekomstige chats — in plaats van steeds opnieuw uitleggen, worden de adviezen alleen maar scherper.",
      emptyKicker: "Leeg · 0 beslissingen",
      emptyTitle: "Nog geen beslissingen.",
      emptyBodyBefore:
        "Wanneer een agent een aanbeveling doet die actie verdient, klik op",
      emptyBodyAfter:
        "onder het antwoord. Het verschijnt hier en informeert elk toekomstig gesprek.",
      startConversation: "Start een gesprek →",
    },
    playbooks: {
      kicker: (count: number) => `Playbooks · ${count}`,
      headline: "Bewezen workflows, geen blanco pagina's.",
      intro:
        "Elke playbook is een gestructureerde reeks prompts waar de agents goed op zijn afgestemd. Kies er een, volg de stappen, bereik het resultaat. Stop met staren naar een leeg scherm.",
      filterAudience: "Filter · doelgroep",
      steps: (n: number, min: number) => `${n} stappen · ~${min} min`,
      runPlaybook: "Voer deze playbook uit",
      missingPlaybook: "Mist er een playbook?",
      requestOne: "Vraag er een aan →",
    },
    profile: {
      kicker: "Bedrijfsprofiel · invoer",
      headline: "Leer de agents alles over jouw bedrijf.",
      intro:
        "Vul dit één keer in. Elke agent kent dan direct je bedrijf — geen eindeloze herhaling meer in elke chat. Hoe specifieker, hoe scherper het advies.",
    },
    auth: {
      loginKicker: "Terugkerende gebruiker",
      loginHeadline: "Welkom terug",
      loginIntro: "Log in op je Eleviq werkruimte.",
      email: "E-mail",
      password: "Wachtwoord",
      loginSubmit: "Inloggen →",
      loginSubmitting: "Inloggen…",
      noAccount: "Geen account?",
      createOne: "Maak er een aan",
      signupKicker: "Nieuw account",
      signupHeadline: "Maak je account aan",
      signupIntro: "Start gratis — 5 berichten inbegrepen. Upgrade naar Pro wanneer je wilt.",
      nameLabel: "Je naam (optioneel)",
      passwordLabel: "Wachtwoord (min. 8 tekens)",
      signupSubmit: "Account aanmaken →",
      signupSubmitting: "Aanmaken…",
      hasAccount: "Al een account?",
      logIn: "Inloggen",
      genericError: "Er is iets misgegaan.",
    },
  },
};

export type Dict = (typeof dict)["en"];

export function t(locale: Locale): Dict {
  return (dict[locale] ?? dict[DEFAULT_LOCALE]) as Dict;
}
