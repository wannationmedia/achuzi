import {
  Bell,
  ShieldCheck,
  CircleHelp,
  Info,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AnubisMark } from "@/components/AnubisMark";
import { LanguageChip } from "@/components/LanguageChip";
import { AccessButton } from "@/components/AccessSheet";

export const metadata = { title: "Profile — ACHUZI#1" };

const TIERS = [
  { name: "Free", price: "R0", points: ["Conversational ACHUZI", "All South African + African languages", "Full accessibility, Braille + voice", "Protection Mode"] },
  { name: "Pro", price: "Soon", points: ["Everything in Free", "World languages", "Autonomous tasks while you're away", "Bring your own models"] },
  { name: "Elite", price: "Soon", points: ["Everything in Pro", "Local AI on-device, Ollama and LAN models", "Control across phone, gadgets + PC", "Overnight background workflows", "Priority WANBOT agents"] },
];

const SETTINGS = [
  { label: "Notifications", icon: Bell, value: "On" },
  { label: "Privacy & Data", icon: ShieldCheck, value: "" },
  { label: "Help & Support", icon: CircleHelp, value: "" },
  { label: "About ACHUZI#1", icon: Info, value: "" },
];

export default function ProfilePage() {
  return (
    <AppShell>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 lg:px-8">
        <div className="flex items-center gap-4">
          <AnubisMark size={56} />
          <div>
            <p className="text-base font-semibold text-ink">Tshifhiwa</p>
            <p className="text-xs text-ink-dim">WANNATION HOLDINGS (PTY) LTD</p>
            <span className="mt-1 inline-block rounded-full bg-gold-dim/20 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-wide text-gold-bright">
              Free tier
            </span>
          </div>
          <AccessButton className="ml-auto lg:hidden" />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <LanguageChip />
        </div>

        <h2 className="mb-3 mt-7 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-bright">
          Plans
        </h2>
        <div className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-1 lg:mx-0 lg:grid lg:grid-cols-3 lg:px-0">
          {TIERS.map((tier, i) => (
            <div
              key={tier.name}
              className={
                "card-glow w-56 shrink-0 snap-start rounded-2xl p-4 lg:w-auto " +
                (i === 0 ? "!border-crimson-bright/70" : "")
              }
            >
              <div className="flex items-baseline justify-between">
                <p className="font-display text-sm font-bold tracking-wide text-ink">{tier.name}</p>
                <p className="text-xs text-gold-bright">{i === 0 ? "Your plan" : tier.price}</p>
              </div>
              <ul className="mt-3 flex flex-col gap-1.5 text-xs text-ink-dim">
                {tier.points.map((pt) => (
                  <li key={pt} className="flex gap-2"><span className="text-crimson-bright" aria-hidden>•</span>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[0.6875rem] text-ink-faint">Accessibility and African languages are free on every plan, forever.</p>

        <div className="mt-7 flex flex-col divide-y divide-panel-border overflow-hidden rounded-2xl border border-panel-border">
          {SETTINGS.map(({ label, icon: Icon, value }) => (
            <button
              key={label}
              className="flex items-center gap-3 bg-panel px-4 py-3.5 text-left"
            >
              <Icon size={16} className="text-gold-bright" />
              <span className="flex-1 text-sm text-ink">{label}</span>
              {value && <span className="text-xs text-ink-faint">{value}</span>}
              <ChevronRight size={14} className="text-ink-faint" />
            </button>
          ))}
        </div>

        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-panel-border px-4 py-3 text-sm text-ink-dim">
          <LogOut size={15} />
          Sign out
        </button>

        <p className="mt-6 text-center text-[0.625rem] text-ink-faint">
          ACHUZI#1 v0.1.0 &middot; Powered by WANNATION HOLDINGS
        </p>
      </div>
    </AppShell>
  );
}
