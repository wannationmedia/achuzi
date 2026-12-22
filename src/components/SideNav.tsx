"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ShieldAlert } from "lucide-react";
import { useT } from "@/lib/prefs";
import { NAV_ITEMS } from "./nav-items";
import { AccessButton } from "./AccessSheet";
import { Wordmark } from "./Wordmark";
import { ECOSYSTEM } from "@/lib/ecosystem";

/** Laptop/desktop side rail (lg+). Hidden on phones. */
export function SideNav() {
  const pathname = usePathname();
  const t = useT();
  return (
    <aside className="relative z-20 hidden h-dvh w-64 shrink-0 flex-col border-r border-gold-dim/15 bg-void/55 px-4 py-6 backdrop-blur-2xl lg:flex">
      <Link href="/home" className="px-2" aria-label="ACHUZI#1 home">
        <Wordmark size="sm" animate />
      </Link>

      <nav aria-label="Main" className="mt-8 flex flex-col gap-1">
        {NAV_ITEMS.map(({ href, key, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={clsx(
                "sheen flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-300",
                active
                  ? "bg-[linear-gradient(100deg,#b3141c,#e8313a_60%,rgba(232,49,58,0.5))] font-semibold text-ink shadow-[0_10px_26px_-10px_rgba(232,49,58,0.9),inset_0_1px_0_rgba(255,255,255,0.18)]"
                  : "text-ink-dim hover:translate-x-1 hover:bg-white/[0.04] hover:text-ink"
              )}
            >
              <span className="sheen-band" aria-hidden />
              <Icon size={18} aria-hidden />
              {t(key)}
            </Link>
          );
        })}
        <Link
          href="/protection"
          className="mt-3 flex items-center gap-3 rounded-xl border border-crimson-dim px-3 py-2.5 text-sm text-crimson-bright hover:bg-crimson/10"
        >
          <ShieldAlert size={18} aria-hidden />
          Protection Mode
        </Link>
      </nav>

      <p className="mb-2 mt-8 px-2 text-[0.6875rem] uppercase tracking-[0.2em] text-ink-faint">
        Ecosystem
      </p>
      <ul className="flex flex-col gap-1">
        {ECOSYSTEM.map((e) => (
          <li key={e.id} className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-ink-dim">
            <e.icon size={16} className="text-gold" aria-hidden />
            <span className="flex-1">{e.name}</span>
            <span className="text-[0.625rem] uppercase tracking-wide text-ink-faint">{e.status}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-3">
        <AccessButton className="justify-center" />
        <p className="px-2 text-[0.625rem] uppercase tracking-[0.2em] text-ink-faint">
          Powered by <span className="text-crimson-bright">WANNATION</span>
        </p>
      </div>
    </aside>
  );
}
