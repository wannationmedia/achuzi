"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import {
  Accessibility,
  Check,
  Globe2,
  Lock,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import {
  DEFAULT_PREFS,
  isRespectful,
  setAccessSheet,
  setPrefs,
  useAccessSheet,
  usePrefs,
} from "@/lib/prefs";
import { GROUP_LABEL, LANGUAGES, findLanguage, type LanguageGroup } from "@/lib/languages";

/** Button that opens the sheet. Put one in every header. */
export function AccessButton({ className }: { className?: string }) {
  const { lang } = usePrefs();
  const short = findLanguage(lang).code.split("-")[0].toUpperCase();
  return (
    <button
      type="button"
      onClick={() => setAccessSheet(true)}
      aria-label="Accessibility and language settings (always free)"
      title="Accessibility & language · Alt+A"
      className={clsx(
        "flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-gold-dim/60 bg-void-2/70 px-2.5 text-gold-bright transition-colors hover:border-gold",
        className
      )}
    >
      <Accessibility size={16} aria-hidden />
      <span className="h-3.5 w-px bg-gold-dim/60" aria-hidden />
      <Globe2 size={14} aria-hidden />
      <span className="text-[0.6875rem] font-semibold tracking-wide">{short}</span>
    </button>
  );
}

/** Mounted once in the root layout. */
export function AccessSheet() {
  const open = useAccessSheet();
  const prefs = usePrefs();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [proNote, setProNote] = useState<string | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Global shortcut: Alt+A toggles the sheet from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        setAccessSheet(!dialog.current?.open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = LANGUAGES.filter(
      (l) => !q || l.name.toLowerCase().includes(q) || l.native.toLowerCase().includes(q)
    );
    return (["south-africa", "africa", "world"] as LanguageGroup[])
      .map((g) => ({ group: g, items: list.filter((l) => l.group === g) }))
      .filter((g) => g.items.length);
  }, [query]);

  function pickLanguage(code: string) {
    const l = findLanguage(code);
    if (l.tier === "pro" && prefs.tier === "free") {
      setProNote(`${l.name} is part of ACHUZI Pro. All South African and African languages, and Arabic, stay free.`);
      return;
    }
    setProNote(null);
    setPrefs({ lang: code });
  }

  return (
    <dialog
      ref={dialog}
      onClose={() => setAccessSheet(false)}
      onClick={(e) => {
        if (e.target === dialog.current) setAccessSheet(false);
      }}
      aria-labelledby="access-title"
      className="access-sheet m-0 mt-auto max-h-[88dvh] w-full max-w-none overflow-hidden rounded-t-3xl border border-gold-dim/40 bg-void-2 p-0 text-ink backdrop:bg-black/70 lg:ml-auto lg:mr-0 lg:mt-0 lg:h-dvh lg:max-h-none lg:w-[26rem] lg:rounded-none lg:rounded-l-3xl"
    >
      <div className="flex max-h-[88dvh] flex-col lg:h-dvh lg:max-h-none">
        <header className="flex items-start gap-3 border-b border-panel-border px-5 pb-4 pt-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-crimson/15 text-crimson-bright ring-1 ring-crimson/40">
            <Accessibility size={20} aria-hidden />
          </span>
          <div className="flex-1">
            <h2 id="access-title" className="font-display text-base font-bold tracking-wide">
              Accessibility &amp; language
            </h2>
            <p className="mt-0.5 text-xs text-ink-dim">
              Always on. Always free. Saved only on this device.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAccessSheet(false)}
            aria-label="Close accessibility and language settings"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-panel-border text-ink-dim hover:text-ink"
          >
            <X size={18} />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-8 pt-4">
          {/* ── Seeing & reading ── */}
          <SectionTitle>Seeing &amp; reading</SectionTitle>
          <div className="card-glow rounded-2xl p-4">
            <p className="mb-2 text-sm font-semibold" id="ts-label">Text size</p>
            <div role="radiogroup" aria-labelledby="ts-label" className="grid grid-cols-3 gap-2">
              {(
                [
                  ["md", "A", "Standard"],
                  ["lg", "A+", "Large"],
                  ["xl", "A++", "Extra large"],
                ] as const
              ).map(([v, glyph, label]) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={prefs.textSize === v}
                  aria-label={`${label} text`}
                  onClick={() => setPrefs({ textSize: v })}
                  className={clsx(
                    "rounded-xl border py-2.5 font-display font-bold transition-colors",
                    v === "md" ? "text-sm" : v === "lg" ? "text-base" : "text-lg",
                    prefs.textSize === v
                      ? "border-crimson-bright bg-crimson/15 text-ink"
                      : "border-panel-border text-ink-dim hover:text-ink"
                  )}
                >
                  {glyph}
                </button>
              ))}
            </div>
            <Toggle
              label="High contrast"
              hint="Brighter text and borders, calmer background."
              on={prefs.contrast === "high"}
              onChange={(v) => setPrefs({ contrast: v ? "high" : "normal" })}
            />
            <Toggle
              label="Easy-read font"
              hint="Atkinson Hyperlegible with wider spacing. Helps with dyslexia and low vision."
              on={prefs.readableFont}
              onChange={(v) => setPrefs({ readableFont: v })}
            />
            <Toggle
              label="Reduce motion"
              hint="Stops animations and the living background."
              on={prefs.motion === "reduce"}
              onChange={(v) => setPrefs({ motion: v ? "reduce" : "auto" })}
            />
            <Toggle
              label="Larger buttons"
              hint="Bigger touch targets for shaky hands or small screens."
              on={prefs.bigTargets}
              onChange={(v) => setPrefs({ bigTargets: v })}
            />
          </div>

          {/* ── Hearing, voice & Braille ── */}
          <SectionTitle>Voice, hearing &amp; Braille</SectionTitle>
          <div className="card-glow rounded-2xl p-4">
            <Toggle
              first
              label="Read replies aloud"
              hint="ACHUZI speaks every answer with your phone's own voice."
              on={prefs.speakReplies}
              onChange={(v) => setPrefs({ speakReplies: v })}
            />
            <Toggle
              label="Show Braille"
              hint="Adds a Braille line under every answer. Refreshable Braille displays work through TalkBack, VoiceOver and NVDA."
              on={prefs.braille}
              onChange={(v) => setPrefs({ braille: v })}
            />
            <p className="mt-3 rounded-xl bg-void-3 px-3 py-2.5 text-xs leading-relaxed text-ink-dim">
              Every reply is also shown as text, so Deaf and hard-of-hearing users never miss
              a voice answer. South African Sign Language (SASL) is in the language list below.
            </p>
          </div>

          {/* ── How ACHUZI speaks to you ── */}
          <SectionTitle>How ACHUZI speaks to you</SectionTitle>
          <div className="card-glow rounded-2xl p-4">
            <Segmented
              label="I am"
              value={prefs.age}
              options={[
                ["young", "Young"],
                ["adult", "Adult"],
                ["elder", "An elder"],
              ]}
              onChange={(v) => setPrefs({ age: v as typeof prefs.age })}
            />
            <Segmented
              label="Speak to me"
              value={prefs.address}
              options={[
                ["auto", "Auto"],
                ["respect", "With respect"],
                ["familiar", "Familiar"],
              ]}
              onChange={(v) => setPrefs({ address: v as typeof prefs.address })}
            />
            {prefs.lang === "ve" && (
              <Segmented
                label="My greeting"
                value={prefs.vendaGreeting}
                options={[
                  ["ndaa", "Ndaa"],
                  ["aa", "Aa"],
                  ["none", "Not set"],
                ]}
                onChange={(v) => setPrefs({ vendaGreeting: v as typeof prefs.vendaGreeting })}
              />
            )}
            <p className="mt-4 rounded-xl bg-void-3 px-3 py-2.5 text-xs leading-relaxed text-ink-dim">
              {prefs.lang === "ve" ? (
                <>
                  ACHUZI will say{" "}
                  <span lang="ve" className="font-semibold text-gold-bright">
                    {isRespectful(prefs) ? "“Vho vuwa hani, Vho-Tshifhiwa?” (inwi)" : "“Wo vuwa hani, Tshifhiwa?” (iwe)"}
                  </span>
                  . Respect is the default for adults and elders. Tshivenḓa wording is a draft for native-speaker review.
                </>
              ) : (
                <>
                  {isRespectful(prefs)
                    ? "ACHUZI uses polite, respectful forms with you."
                    : "ACHUZI talks to you in a warm, familiar way."}{" "}
                  In Tshivenḓa this switches between “inwi” and “iwe”, and adds “Vho-” for respect.
                </>
              )}
            </p>
          </div>

          {/* ── Language ── */}
          <SectionTitle>Language</SectionTitle>
          <label className="flex items-center gap-2 rounded-full border border-panel-border bg-void px-4 py-2.5 focus-within:border-gold-dim">
            <Search size={15} className="text-ink-faint" aria-hidden />
            <span className="sr-only">Search languages</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search languages"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-ink-faint"
            />
          </label>
          {proNote && (
            <p role="status" className="mt-3 rounded-xl border border-gold-dim/50 bg-gold-dim/10 px-3 py-2.5 text-xs text-gold-bright">
              {proNote}
            </p>
          )}
          {groups.map(({ group, items }) => (
            <div key={group} className="mt-4">
              <p className="mb-2 text-[0.6875rem] uppercase tracking-[0.2em] text-ink-faint">
                {GROUP_LABEL[group]}
              </p>
              <ul className="overflow-hidden rounded-2xl border border-panel-border">
                {items.map((l) => {
                  const selected = prefs.lang === l.code;
                  const locked = l.tier === "pro" && prefs.tier === "free";
                  return (
                    <li key={l.code} className="border-b border-panel-border last:border-b-0">
                      <button
                        type="button"
                        onClick={() => pickLanguage(l.code)}
                        aria-pressed={selected}
                        aria-label={`${l.name}${locked ? ", Pro" : ", free"}${selected ? ", selected" : ""}`}
                        className={clsx(
                          "flex w-full items-center gap-3 px-4 py-3 text-left transition-colors",
                          selected ? "bg-crimson/12" : "bg-panel hover:bg-void-3"
                        )}
                      >
                        <span className="flex-1">
                          <span lang={l.code} className="flex items-center gap-2 text-sm font-semibold">
                            {l.native}
                            {l.core && (
                              <span className="rounded-full bg-crimson/20 px-1.5 py-0.5 text-[0.5625rem] font-bold uppercase tracking-wide text-crimson-bright">
                                Core
                              </span>
                            )}
                          </span>
                          <span className="block text-[0.6875rem] text-ink-faint">
                            {l.name}
                            {l.ui === "draft" && " · interface translation in progress"}
                          </span>
                        </span>
                        {locked ? (
                          <span className="flex items-center gap-1 rounded-full border border-gold-dim/60 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wide text-gold-bright">
                            <Lock size={10} aria-hidden /> Pro
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wide text-emerald-300">
                            Free
                          </span>
                        )}
                        {selected && <Check size={16} className="text-crimson-bright" aria-hidden />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <button
            type="button"
            onClick={() => setPrefs({ ...DEFAULT_PREFS, tier: prefs.tier })}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-panel-border px-4 py-3 text-sm text-ink-dim hover:text-ink"
          >
            <RotateCcw size={15} aria-hidden /> Reset to defaults
          </button>
        </div>
      </div>
    </dialog>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-2 mt-5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-bright first:mt-0">
      {children}
    </h3>
  );
}

function Segmented({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (v: string) => void;
}) {
  return (
    <div className="mt-3 first:mt-0" role="radiogroup" aria-label={label}>
      <p className="mb-1.5 text-sm font-semibold">{label}</p>
      <div className="grid grid-cols-3 gap-2">
        {options.map(([v, text]) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={value === v}
            onClick={() => onChange(v)}
            className={clsx(
              "rounded-xl border px-2 py-2 text-xs font-semibold transition-colors",
              value === v
                ? "border-crimson-bright bg-crimson/15 text-ink"
                : "border-panel-border text-ink-dim hover:text-ink"
            )}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

function Toggle({
  label,
  hint,
  on,
  onChange,
  first,
}: {
  label: string;
  hint: string;
  on: boolean;
  onChange: (v: boolean) => void;
  first?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={clsx("flex w-full items-center gap-3 text-left", first ? "" : "mt-4")}
    >
      <span className="flex-1">
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-xs leading-snug text-ink-faint">{hint}</span>
      </span>
      <span
        aria-hidden
        className={clsx(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          on ? "bg-crimson" : "bg-void-3 ring-1 ring-panel-border"
        )}
      >
        <span
          className={clsx(
            "absolute top-0.5 h-5 w-5 rounded-full bg-ink transition-transform",
            on ? "translate-x-[1.375rem]" : "translate-x-0.5"
          )}
        />
      </span>
    </button>
  );
}

