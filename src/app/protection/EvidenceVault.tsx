"use client";

import { useEffect, useRef, useState } from "react";
import { Video, Mic, MapPin, Play, Download, Trash2, X } from "lucide-react";
import {
  type EvidenceItem,
  deleteEvidence,
  clearEvidence,
  downloadEvidence,
} from "@/lib/evidence-vault";

const ICON = { video: Video, audio: Mic, location: MapPin } as const;
const LABEL = { video: "Video", audio: "Audio", location: "Location" } as const;

function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

function formatDuration(ms?: number) {
  if (!ms) return "";
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function MediaPlayer({ item }: { item: EvidenceItem }) {
  const el = useRef<HTMLMediaElement | null>(null);
  // Object URLs point at the on-device blob; revoke when the player closes.
  useEffect(() => {
    if (!item.blob || !el.current) return;
    const u = URL.createObjectURL(item.blob);
    el.current.src = u;
    return () => URL.revokeObjectURL(u);
  }, [item.blob]);
  return item.kind === "video" ? (
    <video
      ref={(n) => {
        el.current = n;
      }}
      controls
      playsInline
      className="mt-2 w-full rounded-lg bg-black"
    />
  ) : (
    <audio
      ref={(n) => {
        el.current = n;
      }}
      controls
      className="mt-2 w-full"
    />
  );
}

export function EvidenceVault({
  items,
  onChanged,
}: {
  items: EvidenceItem[];
  onChanged: () => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<string | null>(null);

  async function remove(id: string) {
    await deleteEvidence(id);
    setConfirm(null);
    if (open === id) setOpen(null);
    onChanged();
  }

  async function removeAll() {
    await clearEvidence();
    setConfirm(null);
    setOpen(null);
    onChanged();
  }

  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-panel-border px-4 py-5 text-center text-xs text-ink-faint">
        No evidence yet. Tap Video, Audio or Location during a session to capture it. It is saved
        only on this device.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col gap-2">
        {items.map((item) => {
          const Icon = ICON[item.kind];
          const when = new Date(item.createdAt);
          const isOpen = open === item.id;
          return (
            <li key={item.id} className="card-glow rounded-xl border border-panel-border p-3">
              <div className="flex items-center gap-3">
                <Icon size={18} className="shrink-0 text-crimson-bright" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink">
                    {LABEL[item.kind]}
                    {item.durationMs ? (
                      <span className="ml-1.5 text-xs font-normal text-ink-dim">
                        {formatDuration(item.durationMs)}
                      </span>
                    ) : null}
                  </p>
                  <p className="text-[11px] text-ink-faint">
                    <time dateTime={when.toISOString()}>{when.toLocaleString()}</time> ·{" "}
                    {formatBytes(item.size)}
                  </p>
                </div>
                {item.kind !== "location" && (
                  <button
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    aria-label={isOpen ? `Close ${LABEL[item.kind]}` : `Play ${LABEL[item.kind]}`}
                    aria-expanded={isOpen}
                    className="rounded-lg p-2 text-gold-bright hover:bg-void-3"
                  >
                    {isOpen ? <X size={16} /> : <Play size={16} />}
                  </button>
                )}
                <button
                  onClick={() => downloadEvidence(item)}
                  aria-label={`Save a copy of ${LABEL[item.kind]} to this device`}
                  className="rounded-lg p-2 text-ink-dim hover:bg-void-3"
                >
                  <Download size={16} />
                </button>
                <button
                  onClick={() => setConfirm(confirm === item.id ? null : item.id)}
                  aria-label={`Delete ${LABEL[item.kind]}`}
                  className="rounded-lg p-2 text-ink-dim hover:bg-void-3"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {item.coords && (
                <p className="mt-2 font-mono text-[11px] text-ink-dim">
                  {item.coords.latitude.toFixed(5)}, {item.coords.longitude.toFixed(5)} (±
                  {Math.round(item.coords.accuracy)} m)
                </p>
              )}
              <p className="mt-1 truncate font-mono text-[10px] text-ink-faint" title={item.sha256}>
                SHA-256 {item.sha256.slice(0, 16)}…
              </p>

              {isOpen && <MediaPlayer item={item} />}

              {confirm === item.id && (
                <div className="mt-2 flex items-center gap-2 rounded-lg bg-crimson/10 px-3 py-2">
                  <p className="flex-1 text-xs text-ink">Delete permanently?</p>
                  <button
                    onClick={() => remove(item.id)}
                    className="rounded-md bg-crimson px-3 py-1 text-xs font-semibold text-ink"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => setConfirm(null)}
                    className="rounded-md px-2 py-1 text-xs text-ink-dim"
                  >
                    Keep
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {confirm === "__all" ? (
        <div className="flex items-center gap-2 rounded-lg bg-crimson/10 px-3 py-2">
          <p className="flex-1 text-xs text-ink">Delete all {items.length} items permanently?</p>
          <button
            onClick={removeAll}
            className="rounded-md bg-crimson px-3 py-1 text-xs font-semibold text-ink"
          >
            Delete all
          </button>
          <button onClick={() => setConfirm(null)} className="rounded-md px-2 py-1 text-xs text-ink-dim">
            Keep
          </button>
        </div>
      ) : (
        <button
          onClick={() => setConfirm("__all")}
          className="self-end text-[11px] text-ink-faint underline-offset-2 hover:text-crimson-bright hover:underline"
        >
          Delete all evidence
        </button>
      )}
    </div>
  );
}
