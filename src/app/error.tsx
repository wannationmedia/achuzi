"use client";

/** Shown instead of a blank screen if a page crashes. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-void px-8 text-center text-ink">
      <p className="font-display text-xl font-bold">Something went wrong</p>
      <p className="max-w-sm text-sm text-ink-dim">ACHUZI hit an error on this screen. Your data is safe on this device.</p>
      <code className="max-w-sm break-all rounded-xl bg-void-3 px-3 py-2 text-xs text-ink-faint">{error.message}</code>
      <button onClick={reset} className="rounded-full bg-crimson px-6 py-3 text-sm font-semibold">Try again</button>
    </main>
  );
}
