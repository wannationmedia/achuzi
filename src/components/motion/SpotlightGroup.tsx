"use client";

import { useEffect, useRef, type ReactNode } from "react";
import clsx from "clsx";
import { reducedMotion } from "@/lib/prefs";

/**
 * Pointer spotlight for a grid of `.spot` cards: every card's light and
 * gold edge follow the finger/cursor, so the whole grid feels lit by one
 * source. One listener, rAF-throttled, no re-renders. Off under reduced
 * motion (cards still show their focus/hover state).
 */
export function SpotlightGroup({
  as: Tag = "div",
  className,
  children,
}: {
  as?: "div" | "ul";
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement & HTMLUListElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion()) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      raf = 0;
      root.querySelectorAll<HTMLElement>(".spot").forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${x - r.left}px`);
        card.style.setProperty("--my", `${y - r.top}px`);
      });
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    root.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      root.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Tag ref={ref} className={clsx("spot-group", className)}>
      {children}
    </Tag>
  );
}
