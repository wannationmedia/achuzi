/**
 * Tiny dictionary-based i18n. English is the source of truth; any key a
 * language lacks falls back to English. Non-English strings here are DRAFTS
 * and must be checked by a native speaker before launch.
 */
const en = {
  "greet.morning": "Good morning",
  "greet.afternoon": "Good afternoon",
  "greet.evening": "Good evening",
  "greet.welcome": "Welcome",
  "home.sub": "Your tomorrow is within reach.",
  "ask.placeholder": "Ask ACHUZI anything...",
  "tab.assist": "Assist",
  "tab.create": "Create",
  "tab.explore": "Explore",
  "chat.help": "How can I help you today?",
  "chat.footer": "Your tomorrow companion. Always here.",
  "nav.home": "Home",
  "nav.chat": "Chat",
  "nav.tools": "Tools",
  "nav.library": "Library",
  "nav.profile": "Profile",
} as const;

export type I18nKey = keyof typeof en;

const ve: Partial<Record<I18nKey, string>> = {
  "greet.morning": "Ndi matsheloni",
  "greet.afternoon": "Ndi masiari",
  "greet.evening": "Ndi madekwana",
  "greet.welcome": "Ri a ni ṱanganedza",
};

const DICTS: Record<string, Partial<Record<I18nKey, string>>> = { "en-ZA": en, ve };

export function translate(lang: string, key: I18nKey): string {
  return DICTS[lang]?.[key] ?? en[key];
}
