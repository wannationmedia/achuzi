import type { ReactNode } from "react";
import clsx from "clsx";

/**
 * Orbiting HUD rings + a breathing core glow around the companion.
 * `speed` < 1 spins faster (thinking), > 1 slower (idle). Pure CSS.
 */
export function OrbitHalo({
  size,
  speed = 1,
  children,
  className,
}: {
  size: number;
  speed?: number;
  children: ReactNode;
  className?: string;
}) {
  const ring = (scale: number, t: string, extra = "", dot?: string) => (
    <span
      aria-hidden
      className={clsx("orbit", extra)}
      style={{
        width: size * scale,
        height: size * scale,
        ["--t" as string]: t,
        ["--orbit" as string]: speed,
        ...(dot ? { ["--dot" as string]: dot } : {}),
      }}
    />
  );
  return (
    <div
      className={clsx("relative flex items-center justify-center", className)}
      style={{ width: size * 1.62, height: size * 1.62 }}
    >
      <span aria-hidden className="core-glow" style={{ width: size * 1.6, height: size * 1.6 }} />
      {ring(1.3, "26s")}
      {ring(1.48, "38s", "dashed reverse", "var(--crimson-bright)")}
      {ring(1.18, "16s", "reverse")}
      {children}
    </div>
  );
}
