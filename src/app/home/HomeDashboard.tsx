"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";
import Link from "next/link";
import { Mic, Search, ArrowRight, Languages, ShieldCheck } from "lucide-react";
import clsx from "clsx";
import { AccessButton } from "@/components/AccessSheet";
import { isRespectful, usePrefs, useT } from "@/lib/prefs";
import { ECOSYSTEM } from "@/lib/ecosystem";
import { AppShell } from "@/components/AppShell";
import { AnubisMark } from "@/components/AnubisMark";
import { pillars } from "@/lib/pillars";
import { LANGUAGES } from "@/lib/languages";
import { SpotlightGroup } from "@/components/motion/SpotlightGroup";

const FREE_LANGS = LANGUAGES.filter((l) => l.tier === "free").length;
const step = (i: number) => ({ "--i": i }) as CSSProperties;
const TABS = ["assist", "create", "explore"] as const;

type Tab = "assist" | "create" | "explore";

const GREETING_NAME = "Tshifhiwa";

const CREATE_SHORTCUTS = [
  { label: "Write a post", prompt: "Help me write a social media post" },
  { label: "Plan my budget", prompt: "Help me plan my monthly budget" },
  { label: "Design a logo brief", prompt: "Help me write a brief for a logo" },
  { label: "Draft a CV", prompt: "Help me draft my CV" },
];

const EXPLORE_SHORTCUTS = [
  { label: "Tshivenda phrase of the day", prompt: "Teach me a Tshivenda phrase" },
  { label: "What's trending in Limpopo", prompt: "What's trending in Limpopo this week" },
  { label: "Local business ideas", prompt: "Give me local business ideas for Limpopo" },
  { label: "Study something new", prompt: "Help me learn something new today" },
];

const CRIMSON_PILLARS = new Set(["legal", "health", "create", "play"]);

function partOfDay(): "greet.morning" | "greet.afternoon" | "greet.evening" {
  const hour = new Date().getHours();
  if (hour < 12) return "greet.morning";
  if (hour < 18) return "greet.afternoon";
  return "greet.evening";
}

export function HomeDashboard() {
  const [tab, setTab] = useState<Tab>("assist");
  const [query, setQuery] = useState("");
  const t = useT();
  const prefs = usePrefs();
  const displayName =
    prefs.lang === "ve" && isRespectful(prefs) ? `Vho-${GREETING_NAME}` : GREETING_NAME;
  const greetKey = useSyncExternalStore(
    () => () => {},
    partOfDay,
    () => "greet.welcome" as const
  );

  return (
    <AppShell>
      <header className="flex items-start justify-between gap-3 px-5 pt-6 lg:px-8 lg:pt-10">
        <div>
          <p className="rise text-xl text-ink-dim lg:text-3xl" style={step(0)}>{t(greetKey)},</p>
          <p className="rise text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink lg:text-5xl" style={step(1)}>
            {displayName} <span aria-hidden className="wave-hand">👋</span>
          </p>
          <p className="rise mt-1 text-xs text-ink-dim lg:text-sm" style={step(2)}>{t("home.sub")}</p>
        </div>
        <div className="rise flex items-center gap-2" style={step(1)}>
          <AccessButton className="lg:hidden" />
          <Link href="/profile" aria-label="Open profile" className="rounded-full">
            <AnubisMark size={46} />
          </Link>
        </div>
      </header>

      <ul aria-label="Your companion status" className="rise mx-5 mt-4 flex gap-2 overflow-x-auto text-[0.6875rem] text-ink-dim lg:mx-8" style={step(3)}>
        <li className="card-glow flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1">
          <span className="live-dot" aria-hidden /> Online
        </li>
        <li className="card-glow flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1">
          <ShieldCheck size={12} className="text-gold-bright" aria-hidden /> Private on this device
        </li>
        <li className="card-glow flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1">
          <Languages size={12} className="text-gold-bright" aria-hidden /> {FREE_LANGS} free languages
        </li>
      </ul>

      <form
        action="/chat"
        role="search"
        className="aura rise mx-5 mt-5 flex items-center gap-3 rounded-full bg-void-2/80 py-1.5 pl-5 pr-1.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.95)] backdrop-blur-xl lg:mx-8"
        style={step(4)}
      >
        <Search size={17} className="text-ink-faint" aria-hidden />
        <label htmlFor="home-ask" className="sr-only">{t("ask.placeholder")}</label>
        <input
          id="home-ask"
          name="q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("ask.placeholder")}
          className="flex-1 bg-transparent py-2 text-sm text-ink placeholder:text-ink-faint outline-none"
        />
        <Link
          href="/chat?voice=1"
          aria-label="Ask with your voice"
          className="mic-core flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-crimson-bright to-crimson text-ink"
        >
          <Mic size={18} aria-hidden />
        </Link>
      </form>

      <div
        role="tablist"
        aria-label="Home sections"
        className="card-glow rise relative mx-5 mt-5 flex rounded-full p-1 text-sm lg:mx-8 lg:max-w-md"
        style={step(5)}
      >
        <span
          aria-hidden
          className="slide-ind absolute bottom-1 left-1 top-1 rounded-full border border-crimson-bright/80 bg-[linear-gradient(180deg,rgba(255,90,95,0.32),rgba(232,49,58,0.14))] shadow-[0_0_22px_-4px_rgba(232,49,58,0.85),inset_0_1px_0_rgba(255,255,255,0.18)]"
          style={{ width: "calc((100% - 0.5rem) / 3)", transform: `translateX(${TABS.indexOf(tab) * 100}%)` }}
        />
        {TABS.map((id) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={clsx(
              "relative z-10 flex-1 rounded-full py-2 font-semibold transition-colors duration-300",
              tab === id ? "text-ink" : "text-ink-dim hover:text-ink"
            )}
          >
            {t(`tab.${id}`)}
          </button>
        ))}
      </div>

      <section key={tab} className="px-5 pb-8 pt-5 lg:px-8">
        {tab === "assist" && (
          <>
            <h2 className="sr-only">Nine pillars. One companion.</h2>
            <SpotlightGroup className="grid grid-cols-3 gap-2.5 lg:gap-4">
              {pillars.map((p, i) => {
                const hot = CRIMSON_PILLARS.has(p.id);
                return (
                  <Link
                    key={p.id}
                    href={p.href}
                    style={step(6 + i * 0.6)}
                    className="card-glow spot rise group flex flex-col items-center gap-1.5 rounded-[1.25rem] px-2 pb-3 pt-4 text-center lg:gap-2 lg:py-6"
                  >
                    <span
                      className={clsx(
                        "mb-1 flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-500 [transition-timing-function:var(--ease-spring)] group-hover:scale-110 group-hover:-rotate-3 lg:h-14 lg:w-14",
                        hot
                          ? "border-crimson-bright/25 bg-[radial-gradient(circle_at_30%_25%,rgba(255,90,95,0.28),rgba(232,49,58,0.04)_70%)]"
                          : "border-gold/25 bg-[radial-gradient(circle_at_30%_25%,rgba(243,216,136,0.22),rgba(217,173,85,0.03)_70%)]"
                      )}
                    >
                      <p.icon
                        size={26}
                        strokeWidth={1.6}
                        aria-hidden
                        className={clsx(
                          hot
                            ? "text-crimson-bright drop-shadow-[0_0_10px_rgba(232,49,58,0.7)]"
                            : "text-gold-bright drop-shadow-[0_0_10px_rgba(217,173,85,0.6)]"
                        )}
                      />
                    </span>
                    <span className="text-sm font-semibold text-ink">{p.label}</span>
                    <span className="text-[0.625rem] leading-tight text-ink-faint lg:text-xs">{p.tagline}</span>
                  </Link>
                );
              })}
            </SpotlightGroup>

            <div className="rise mb-3 mt-8 flex items-center justify-between" style={step(12)}>
              <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-bright">
                Your WANNATION ecosystem
              </h2>
              <span className="text-[0.625rem] text-ink-faint">Connecting soon</span>
            </div>
            <SpotlightGroup as="ul" className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
              {ECOSYSTEM.map((e, i) => (
                <li key={e.id} className="card-glow spot rise w-40 shrink-0 snap-start rounded-2xl p-3.5 lg:w-auto" style={step(13 + i * 0.6)}>
                  <div className="flex items-center justify-between">
                    <e.icon size={20} className="text-crimson-bright" aria-hidden />
                    <span className="rounded-full border border-panel-border px-1.5 py-0.5 text-[0.5625rem] uppercase tracking-wide text-ink-faint">
                      {e.status}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-ink">{e.name}</p>
                  <p className="mt-0.5 text-[0.6875rem] leading-snug text-ink-faint">{e.blurb}</p>
                </li>
              ))}
            </SpotlightGroup>
          </>
        )}

        {tab === "create" && (
          <ShortcutList
            heading="Start creating"
            items={CREATE_SHORTCUTS}
          />
        )}

        {tab === "explore" && (
          <ShortcutList heading="Discover" items={EXPLORE_SHORTCUTS} />
        )}
      </section>
    </AppShell>
  );
}

function ShortcutList({
  heading,
  items,
}: {
  heading: string;
  items: { label: string; prompt: string }[];
}) {
  return (
    <div>
      <p className="rise mb-3 text-[0.6875rem] uppercase tracking-[0.2em] text-gold-bright">
        {heading}
      </p>
      <SpotlightGroup className="flex flex-col gap-2">
        {items.map((item, i) => (
          <Link
            key={item.label}
            href={`/chat?q=${encodeURIComponent(item.prompt)}`}
            style={step(i + 1)}
            className="card-glow spot rise nudge flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm text-ink"
          >
            {item.label}
            <ArrowRight size={15} className="text-gold-bright" aria-hidden />
          </Link>
        ))}
      </SpotlightGroup>
    </div>
  );
}
