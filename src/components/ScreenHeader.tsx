import { AccessButton } from "./AccessSheet";

export function ScreenHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="flex shrink-0 items-start gap-3 border-b border-panel-border px-5 py-5">
      <div className="flex-1">
        <h1 className="font-display text-lg font-bold tracking-wide text-ink">{title}</h1>
        {subtitle && <p className="mt-1 text-xs text-ink-dim">{subtitle}</p>}
      </div>
      <AccessButton className="lg:hidden" />
    </header>
  );
}
