"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Mic, Search, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { AccessButton } from "@/components/AccessSheet";
import { isRespectful, usePrefs, useT } from "@/lib/prefs";
import { ECOSYSTEM } from "@/lib/ecosystem";
import { AppShell } from "@/components/AppShell";
import { AnubisMark } from "@/components/AnubisMark";
import { pillars } from "@/lib/pillars";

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
          <p className="text-xl text-ink lg:text-3xl">{t(greetKey)},</p>
          <p className="text-2xl font-extrabold text-ink lg:text-4xl">
            {displayName} <span aria-hidden>👋</span>
          </p>
          <p className="mt-1 text-xs text-ink-dim lg:text-sm">{t("home.sub")}</p>
        </div>
        <div className="flex items-center gap-2">
          <AccessButton className="lg:hidden" />
          <Link href="/profile" aria-label="Open profile" className="rounded-full">
            <AnubisMark size={44} />
          </Link>
        </div>
      </header>

      <form
        action="/chat"
        role="search"
        className="mx-5 mt-5 flex items-center gap-3 rounded-full border border-panel-border bg-void-2/90 py-1.5 pl-5 pr-1.5 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.9)] focus-within:border-gold-dim lg:mx-8"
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
          className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-crimson-bright to-crimson text-ink shadow-[0_0_18px_rgba(232,49,58,0.6)]"
        >
          <Mic size={18} aria-hidden />
        </Link>
      </form>

      <div role="tablist" aria-label="Home sections" className="mx-5 mt-5 grid grid-cols-3 gap-2 text-sm lg:mx-8 lg:max-w-md">
        {(["assist", "create", "explore"] as const).map((id) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={clsx(
              "rounded-full border py-2 font-semibold transition-colors",
              tab === id
                ? "border-crimson-bright bg-crimson/20 text-ink shadow-[0_0_16px_-4px_rgba(232,49,58,0.8)]"
                : "border-panel-border bg-void-2/70 text-ink-dim hover:text-ink"
            )}
          >
            {t(`tab.${id}`)}
          </button>
        ))}
      </div>

      <section className="px-5 pb-6 pt-5 lg:px-8">
        {tab === "assist" && (
          <>
            <h2 className="sr-only">Nine pillars. One companion.</h2>
            <div className="grid grid-cols-3 gap-2.5 lg:gap-4">
              {pillars.map((p) => (
                <Link
                  key={p.id}
                  href={p.href}
                  className="card-glow group flex flex-col items-center gap-1.5 rounded-2xl px-2 pb-3 pt-4 text-center transition-all hover:border-gold-dim active:scale-95 lg:gap-2 lg:py-6"
                >
                  <p.icon
                    size={30}
                    strokeWidth={1.5}
                    aria-hidden
                    className={clsx(
                      "mb-1 transition-transform group-hover:scale-110",
                      CRIMSON_PILLARS.has(p.id)
                        ? "text-crimson-bright drop-shadow-[0_0_8px_rgba(232,49,58,0.55)]"
                        : "text-gold-bright drop-shadow-[0_0_8px_rgba(217,173,85,0.45)]"
                    )}
                  />
                  <span className="text-sm font-semibold text-ink">{p.label}</span>
                  <span className="text-[0.625rem] leading-tight text-ink-faint lg:text-xs">{p.tagline}</span>
                </Link>
              ))}
            </div>

            <div className="mb-3 mt-7 flex items-center justify-between">
              <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-bright">
                Your WANNATION ecosystem
              </h2>
              <span className="text-[0.625rem] text-ink-faint">Connecting soon</span>
            </div>
            <ul className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
              {ECOSYSTEM.map((e) => (
                <li key={e.id} className="card-glow w-40 shrink-0 snap-start rounded-2xl p-3.5 lg:w-auto">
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
            </ul>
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
      <p className="mb-3 text-[0.6875rem] uppercase tracking-[0.2em] text-ink-faint">
        {heading}
      </p>
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <Link
            key={item.label}
            href={`/chat?q=${encodeURIComponent(item.prompt)}`}
            className="card-glow flex items-center justify-between rounded-xl border border-panel-border px-4 py-3 text-sm text-ink transition-colors hover:border-gold-dim"
          >
            {item.label}
            <ArrowRight size={14} className="text-ink-faint" />
          </Link>
        ))}
      </div>
    </div>
  );
}
