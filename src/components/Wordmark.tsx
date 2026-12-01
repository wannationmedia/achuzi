import clsx from "clsx";

/** ACHUZI#1 wordmark: metallic gold ACHUZI, crimson #1 (as on the poster). */
export function Wordmark({
  size = "md",
  tagline = false,
  animate = false,
}: {
  size?: "sm" | "md" | "lg";
  tagline?: boolean;
  /** Light passes over the gold; tagline letters close in. */
  animate?: boolean;
}) {
  return (
    <span className="inline-flex flex-col items-center leading-none">
      <span
        className={clsx(
          "font-display font-black tracking-wide",
          size === "sm" && "text-xl",
          size === "md" && "text-2xl",
          size === "lg" && "text-[2.75rem] sm:text-5xl lg:text-7xl"
        )}
      >
        <span className={clsx("text-gold-metal", animate && "shimmer")}>ACHUZI</span>
        <span className="text-crimson-metal">#1</span>
      </span>
      {tagline && (
        <span
          className={clsx(
            "font-display mt-2 text-[0.625rem] font-semibold tracking-[0.42em] text-gold-bright/90",
            animate && "tracking-reveal"
          )}
        >
          YOUR TOMORROW COMPANION
        </span>
      )}
    </span>
  );
}
