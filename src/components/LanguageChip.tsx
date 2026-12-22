"use client";

import { Accessibility, Globe2 } from "lucide-react";
import { findLanguage, LANGUAGES } from "@/lib/languages";
import { setAccessSheet, usePrefs } from "@/lib/prefs";

const FREE_COUNT = LANGUAGES.filter((l) => l.tier === "free").length;

/** Welcome-screen entry to language + accessibility (before sign-in). */
export function LanguageChip() {
  const { lang } = usePrefs();
  return (
    <button
      type="button"
      onClick={() => setAccessSheet(true)}
      className="flex items-center gap-2 rounded-full border border-gold-dim/60 bg-void/70 px-4 py-2 text-xs text-ink backdrop-blur hover:border-gold"
    >
      <Globe2 size={14} className="text-gold-bright" aria-hidden />
      <span className="font-semibold">{findLanguage(lang).native}</span>
      <span className="text-ink-faint">· {FREE_COUNT} free languages</span>
      <span className="mx-1 h-3.5 w-px bg-gold-dim/60" aria-hidden />
      <Accessibility size={14} className="text-gold-bright" aria-hidden />
      <span className="sr-only">Open accessibility and language settings</span>
    </button>
  );
}
