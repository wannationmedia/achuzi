"use client";

import { useSyncExternalStore } from "react";
import { findLanguage } from "./languages";
import { translate, type I18nKey } from "./i18n";

/**
 * Accessibility + language preferences. Always available, always free.
 * Stored only on this device (localStorage). Applied as data-* attributes on
 * <html> so CSS can react instantly; an inline script in layout.tsx applies
 * them before first paint (no flash).
 */
export type Prefs = {
  lang: string;
  textSize: "md" | "lg" | "xl";
  contrast: "normal" | "high";
  motion: "auto" | "reduce";
  readableFont: boolean;
  speakReplies: boolean;
  braille: boolean;
  bigTargets: boolean;
  tier: "free" | "pro" | "elite";
  /** Who ACHUZI is talking to: drives respect forms (Tshivenḓa inwi / iwe, Vho-). */
  age: "unset" | "young" | "adult" | "elder";
  address: "auto" | "respect" | "familiar";
  /** Tshivenḓa greeting the user uses: men "Ndaa", women "Aa". */
  vendaGreeting: "none" | "ndaa" | "aa";
};

export const DEFAULT_PREFS: Prefs = {
  lang: "en-ZA",
  textSize: "md",
  contrast: "normal",
  motion: "auto",
  readableFont: false,
  speakReplies: false,
  braille: false,
  bigTargets: false,
  tier: "free",
  age: "unset",
  address: "auto",
  vendaGreeting: "none",
};

/** Respect is the default: only "young" (or an explicit choice) goes familiar. */
export function isRespectful(p: Pick<Prefs, "age" | "address">): boolean {
  if (p.address === "respect") return true;
  if (p.address === "familiar") return false;
  return p.age !== "young";
}

import { PREFS_KEY } from "./prefs-boot";

let state: Prefs = DEFAULT_PREFS;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (raw) state = { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    /* private mode or corrupt value: keep defaults */
  }
}

export function applyPrefsToDocument(p: Prefs) {
  const el = document.documentElement;
  const lang = findLanguage(p.lang);
  el.lang = lang.code;
  el.dir = lang.rtl ? "rtl" : "ltr";
  el.dataset.textsize = p.textSize;
  el.dataset.contrast = p.contrast;
  el.dataset.motion = p.motion;
  el.dataset.readable = p.readableFont ? "on" : "off";
  el.dataset.bigtargets = p.bigTargets ? "on" : "off";
}

export function setPrefs(patch: Partial<Prefs>) {
  load();
  state = { ...state, ...patch };
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(state));
  } catch {
    /* ignore quota/private mode */
  }
  applyPrefsToDocument(state);
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  load();
  return state;
}

export function usePrefs(): Prefs {
  return useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_PREFS);
}

/* ── Accessibility sheet open/close (global, so any screen can open it) ── */
let sheetOpen = false;
const sheetListeners = new Set<() => void>();
export function setAccessSheet(open: boolean) {
  sheetOpen = open;
  sheetListeners.forEach((l) => l());
}
export function useAccessSheet() {
  return useSyncExternalStore(
    (cb) => {
      sheetListeners.add(cb);
      return () => sheetListeners.delete(cb);
    },
    () => sheetOpen,
    () => false
  );
}

export function reducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return (
    document.documentElement.dataset.motion === "reduce" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function useT() {
  const { lang } = usePrefs();
  return (key: I18nKey) => translate(lang, key);
}

/** Speak text aloud with the device's own voice (offline on most phones). */
export function speak(text: string, lang: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  window.speechSynthesis.speak(u);
}
