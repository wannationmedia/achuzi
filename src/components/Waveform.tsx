/** Decorative crimson audio waveform (brand motif from the poster). */
export function Waveform({ bars = 21, className = "" }: { bars?: number; className?: string }) {
  return (
    <span aria-hidden className={`wave-bars ${className}`}>
      {Array.from({ length: bars }, (_, i) => {
        const mid = (bars - 1) / 2;
        const h = 30 + 70 * (1 - Math.abs(i - mid) / mid) * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7)));
        return <i key={i} style={{ height: `${h}%`, animationDelay: `${(i % 7) * 0.12}s` }} />;
      })}
    </span>
  );
}
