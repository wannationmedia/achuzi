"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useT } from "@/lib/prefs";
import { NAV_ITEMS } from "./nav-items";

/** Floating glass dock (phones). A lit pill glides to the active tab. */
export function BottomNav() {
  const pathname = usePathname();
  const t = useT();
  const activeIndex = NAV_ITEMS.findIndex(
    ({ href }) => pathname === href || pathname.startsWith(href + "/")
  );

  return (
    <nav
      aria-label="Main"
      className="sticky inset-x-0 bottom-0 z-30 px-3 pt-2 lg:hidden"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.6rem)" }}
    >
      <div className="card-glow relative mx-auto max-w-md overflow-hidden rounded-[1.6rem] bg-void/70 px-1.5 backdrop-blur-2xl">
        <span
          aria-hidden
          className="slide-ind absolute inset-y-1.5 left-1.5 rounded-[1.2rem] bg-[radial-gradient(80%_100%_at_50%_0%,rgba(255,90,95,0.32),rgba(232,49,58,0.06)_70%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
          style={{
            width: `calc((100% - 0.75rem) / ${NAV_ITEMS.length})`,
            transform: `translateX(${Math.max(activeIndex, 0) * 100}%)`,
            opacity: activeIndex < 0 ? 0 : 1,
          }}
        >
          <span className="absolute left-1/2 top-0 h-0.5 w-7 -translate-x-1/2 rounded-full bg-crimson-bright shadow-[0_0_12px_2px_rgba(232,49,58,0.9)]" />
        </span>
        <ul className="relative flex items-stretch justify-between">
          {NAV_ITEMS.map(({ href, key, icon: Icon }, i) => {
            const active = i === activeIndex;
            return (
              <li key={href} className="flex-1">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className="group relative flex flex-col items-center gap-1 pb-2.5 pt-3 text-[0.6875rem]"
                >
                  <Icon
                    size={21}
                    strokeWidth={active ? 2.2 : 1.7}
                    aria-hidden
                    className={clsx(
                      "transition-all duration-500 [transition-timing-function:var(--ease-spring)]",
                      active
                        ? "-translate-y-0.5 scale-110 text-crimson-bright drop-shadow-[0_0_8px_rgba(232,49,58,0.8)]"
                        : "text-ink-faint group-hover:text-ink-dim"
                    )}
                  />
                  <span className={clsx("transition-colors", active ? "font-semibold text-crimson-bright" : "text-ink-faint")}>
                    {t(key)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
