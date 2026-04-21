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
      quotaExhausted: (limit: number) =>
        `You've used all ${limit} messages this month.`,
      upgradeCta: (limit: number | string) =>
        `Upgrade to Pro for ${limit} per month.`,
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
      upgradeCta: (limit: number | string) =>
        `Upgrade naar Pro voor ${limit} per maand.`,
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
  },
};

export type Dict = (typeof dict)["en"];

export function t(locale: Locale): Dict {
  return (dict[locale] ?? dict[DEFAULT_LOCALE]) as Dict;
}
