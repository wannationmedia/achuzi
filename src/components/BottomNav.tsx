"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useT } from "@/lib/prefs";
import { NAV_ITEMS } from "./nav-items";

export function BottomNav() {
  const pathname = usePathname();
  const t = useT();

  return (
    <nav
      aria-label="Main"
      className="sticky inset-x-0 bottom-0 z-30 border-t border-panel-border bg-void/92 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {NAV_ITEMS.map(({ href, key, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className="group relative flex flex-col items-center gap-1 pb-2.5 pt-3 text-[0.6875rem]"
              >
                {active && (
                  <span
                    aria-hidden
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-crimson shadow-[0_0_10px_rgba(232,49,58,0.9)]"
                  />
                )}
                <Icon
                  size={21}
                  strokeWidth={active ? 2.2 : 1.7}
                  aria-hidden
                  className={clsx(
                    "transition-colors",
                    active
                      ? "text-crimson-bright drop-shadow-[0_0_6px_rgba(232,49,58,0.7)]"
                      : "text-ink-faint group-hover:text-ink-dim"
                  )}
                />
                <span className={active ? "font-semibold text-crimson-bright" : "text-ink-faint"}>
                  {t(key)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
