import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "sheen nudge inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition-[transform,filter,border-color,background-color] duration-300 active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary:
    "sheen-auto bg-[linear-gradient(100deg,#b3141c_0%,#e8313a_45%,#ff5a5f_100%)] text-ink shadow-[0_10px_30px_-8px_rgba(232,49,58,0.7),inset_0_1px_0_rgba(255,255,255,0.25)] hover:brightness-110",
  secondary:
    "border border-gold-dim/35 text-ink bg-void/55 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,244,207,0.06)] hover:border-gold/70",
  ghost: "text-ink-dim hover:text-ink",
};

export function GlowButton({
  children,
  variant = "primary",
  href,
  className,
  ...props
}: {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = clsx(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        <span className="sheen-band" aria-hidden />
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      <span className="sheen-band" aria-hidden />
      {children}
    </button>
  );
}
