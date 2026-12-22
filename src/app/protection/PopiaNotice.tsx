"use client";

import { ShieldCheck, X } from "lucide-react";

/** Bump the version whenever the notice text changes materially, so users see it again. */
export const POPIA_CONSENT_KEY = "achuzi.popia.protection.v1";

/**
 * Owner TODO: set the Information Officer contact (email or phone) registered with the
 * Information Regulator. The line is hidden while this is empty.
 */
const INFORMATION_OFFICER_CONTACT = "";

const POINTS: { title: string; body: string }[] = [
  {
    title: "What we collect",
    body: "Video, audio and your GPS location, but only when you tap a button. Nothing starts on its own, and starting a session does not switch anything on.",
  },
  {
    title: "Where it stays",
    body: "Only on this device, in this app's IndexedDB storage. This app does not currently add separate file-level encryption, so protect your device account and backups. It is not uploaded or sent to WANNATION or anyone else.",
  },
  {
    title: "Why",
    body: "So you have your own record of an incident that you can choose to share later, for example with SAPS or a lawyer.",
  },
  {
    title: "Your control",
    body: "Play, save a copy, or delete any item at any time. Deleting is permanent. Clearing this browser's data also deletes the vault.",
  },
  {
    title: "Tamper check",
    body: "Each item gets a SHA-256 checksum when saved. It can help detect later changes when compared with a separately preserved checksum; stored beside the item, it is not proof of origin or an independent chain of custody.",
  },
  {
    title: "Other people",
    body: "Recordings may capture other people. In South Africa you may generally record a conversation you take part in, but how you share it is your responsibility. This is general information, not legal advice.",
  },
];

export function PopiaNotice({
  mode,
  onAccept,
  onClose,
}: {
  /** "consent" before first use; "review" when reopened from the link. */
  mode: "consent" | "review";
  onAccept: () => void;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="popia-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center"
    >
      <div className="card-glow max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-gold-dim/50 bg-void-2 p-5 sm:rounded-3xl">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-void-3">
            <ShieldCheck size={20} className="text-gold-bright" aria-hidden />
          </span>
          <div className="flex-1">
            <h2 id="popia-title" className="font-display text-base font-bold text-ink">
              Your privacy (POPIA)
            </h2>
            <p className="mt-0.5 text-xs text-ink-dim">
              Read this before you record anything.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close privacy notice"
            className="rounded-full p-1.5 text-ink-faint hover:text-ink"
          >
            <X size={18} />
          </button>
        </div>

        <dl className="mt-4 flex flex-col gap-3">
          {POINTS.map((p) => (
            <div key={p.title}>
              <dt className="text-xs font-semibold text-gold-bright">{p.title}</dt>
              <dd className="mt-0.5 text-[13px] leading-relaxed text-ink-dim">{p.body}</dd>
            </div>
          ))}
          <div>
            <dt className="text-xs font-semibold text-gold-bright">Responsible party</dt>
            <dd className="mt-0.5 text-[13px] leading-relaxed text-ink-dim">
              WANNATION HOLDINGS (PTY) LTD.
              {INFORMATION_OFFICER_CONTACT &&
                ` Information Officer: ${INFORMATION_OFFICER_CONTACT}.`}{" "}
              You may complain to the Information Regulator of South Africa.
            </dd>
          </div>
        </dl>

        {mode === "consent" ? (
          <div className="mt-5 flex flex-col gap-2">
            <button
              onClick={onAccept}
              className="w-full rounded-xl bg-gradient-to-r from-crimson to-crimson-bright px-5 py-3 text-sm font-semibold text-ink"
            >
              I understand, continue
            </button>
            <button
              onClick={onClose}
              className="w-full rounded-xl border border-panel-border px-5 py-3 text-sm font-medium text-ink-dim"
            >
              Not now
            </button>
          </div>
        ) : (
          <button
            onClick={onClose}
            className="mt-5 w-full rounded-xl border border-panel-border px-5 py-3 text-sm font-medium text-ink-dim"
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
}
