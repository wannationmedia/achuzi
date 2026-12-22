"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Video,
  Mic,
  MapPin,
  FileCheck2,
  Scale,
  PhoneCall,
  ShieldAlert,
  Radio,
  Loader2,
  Lock,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AccessButton } from "@/components/AccessSheet";
import {
  type EvidenceItem,
  listEvidence,
  saveMedia,
  saveLocation,
  pickMimeType,
  newId,
  requestPersistence,
} from "@/lib/evidence-vault";
import { EvidenceVault } from "./EvidenceVault";
import { PopiaNotice, POPIA_CONSENT_KEY } from "./PopiaNotice";

type MediaKind = "video" | "audio";
type TileId = MediaKind | "location" | "evidence" | "legal" | "emergency";

const GUIDANCE_TIPS = [
  "You have the right to remain silent. You can request a lawyer. I'm documenting this interaction.",
  "Stay calm and keep your hands visible. Ask for a badge or case number if it's an official.",
  "You do not have to consent to a search of your phone or belongings without a warrant.",
  "If you're asked to sign something you don't understand, you can ask for time to read it first.",
];

const EMERGENCY = [
  { label: "SAPS emergency", number: "10111" },
  { label: "Any network (mobile)", number: "112" },
  { label: "GBV Command Centre", number: "0800428428", display: "0800 428 428" },
];

interface Recording {
  recorder: MediaRecorder;
  stream: MediaStream;
  chunks: Blob[];
  startedAt: number;
}

interface TimelineEvent {
  at: number; // epoch ms
  text: string;
}

function formatTime(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.floor(totalSeconds % 60);
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

function describeMediaError(err: unknown, kind: MediaKind): string {
  const name = err instanceof DOMException ? err.name : "";
  const device = kind === "video" ? "camera" : "microphone";
  if (name === "NotAllowedError" || name === "SecurityError")
    return `Permission for the ${device} was refused. You can allow it in your browser or phone settings.`;
  if (name === "NotFoundError" || name === "OverconstrainedError")
    return `No ${device} was found on this device.`;
  if (name === "NotReadableError") return `The ${device} is busy in another app.`;
  return `Could not start the ${device}.`;
}

function describeGeoError(err: GeolocationPositionError): string {
  if (err.code === err.PERMISSION_DENIED)
    return "Location permission was refused. You can allow it in your browser or phone settings.";
  if (err.code === err.TIMEOUT) return "Location took too long. Try again, ideally outdoors.";
  return "Location is unavailable right now.";
}

export function ProtectionMode() {
  const [notice, setNotice] = useState<null | "consent" | "review">(null);

  const [active, setActive] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [startedAt, setStartedAt] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [events, setEvents] = useState<TimelineEvent[]>([]);

  const [recording, setRecording] = useState<Record<MediaKind, boolean>>({
    video: false,
    audio: false,
  });
  const [starting, setStarting] = useState<MediaKind | null>(null);
  const [locating, setLocating] = useState(false);
  const [lastFix, setLastFix] = useState<EvidenceItem | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const [vault, setVault] = useState<EvidenceItem[]>([]);
  const [showVault, setShowVault] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);

  const recs = useRef<Partial<Record<MediaKind, Recording>>>({});
  const preview = useRef<HTMLVideoElement>(null);
  const guidanceRef = useRef<HTMLDivElement>(null);
  const vaultRef = useRef<HTMLDivElement>(null);
  const sessionRef = useRef("");

  const refreshVault = useCallback(() => {
    listEvidence()
      .then(setVault)
      .catch((e: Error) => setError(e.message));
  }, []);

  const log = useCallback((text: string) => {
    setEvents((prev) => [...prev, { at: Date.now(), text }]);
  }, []);

  // The vault lives in IndexedDB (client-only), so load it after mount.
  useEffect(() => {
    let alive = true;
    listEvidence()
      .then((items) => alive && setVault(items))
      .catch((e: Error) => alive && setError(e.message));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const tick = window.setInterval(
      () => setElapsed(Math.floor((Date.now() - startedAt) / 1000)),
      1000,
    );
    return () => window.clearInterval(tick);
  }, [active, startedAt]);

  useEffect(() => {
    if (!active) return;
    let i = 0;
    const rotate = window.setInterval(() => {
      i = (i + 1) % GUIDANCE_TIPS.length;
      setTipIndex(i);
      log(`Guidance: ${GUIDANCE_TIPS[i]}`);
    }, 15000);
    return () => window.clearInterval(rotate);
  }, [active, log]);

  // Never leave the camera or mic running if the user navigates away.
  useEffect(() => {
    const current = recs.current;
    return () => {
      (Object.keys(current) as MediaKind[]).forEach((k) => {
        const r = current[k];
        if (r && r.recorder.state !== "inactive") r.recorder.stop();
      });
    };
  }, []);

  function acceptNotice() {
    localStorage.setItem(POPIA_CONSENT_KEY, new Date().toISOString());
    setNotice(null);
    void requestPersistence();
    beginSession();
  }

  function beginSession() {
    const id = newId("session");
    const now = Date.now();
    sessionRef.current = id;
    setSessionId(id);
    setStartedAt(now);
    setElapsed(0);
    setTipIndex(0);
    setEvents([{ at: now, text: "Protection Mode started. Nothing is recording yet." }]);
    setError("");
    setActive(true);
  }

  function startSession() {
    if (!localStorage.getItem(POPIA_CONSENT_KEY)) {
      setNotice("consent");
      return;
    }
    beginSession();
  }

  function stopMedia(kind: MediaKind) {
    const r = recs.current[kind];
    if (r && r.recorder.state !== "inactive") r.recorder.stop();
  }

  function endSession() {
    stopMedia("video");
    stopMedia("audio");
    log("Protection Mode ended.");
    setActive(false);
    setLastFix(null);
    setShowEmergency(false);
  }

  async function startMedia(kind: MediaKind) {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("Recording is not supported in this browser. Try Chrome, Edge, Firefox or Safari.");
      return;
    }
    setStarting(kind);
    try {
      const stream = await navigator.mediaDevices.getUserMedia(
        kind === "video"
          ? { video: { facingMode: "environment" }, audio: true }
          : { audio: { echoCancellation: false, noiseSuppression: false } },
      );
      const mimeType = pickMimeType(kind);
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      // Runs from a tap handler, not during render (compiler false positive).
      // eslint-disable-next-line react-hooks/purity
      const rec: Recording = { recorder, stream, chunks: [], startedAt: Date.now() };
      const sid = sessionRef.current;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) rec.chunks.push(e.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (recs.current[kind] === rec) delete recs.current[kind];
        setRecording((prev) => ({ ...prev, [kind]: false }));
        if (kind === "video" && preview.current) preview.current.srcObject = null;
        const blob = new Blob(rec.chunks, { type: recorder.mimeType || mimeType || "" });
        if (blob.size === 0) {
          setError(`The ${kind} recording was empty and was not saved.`);
          return;
        }
        try {
          const item = await saveMedia({
            sessionId: sid,
            kind,
            blob,
            createdAt: rec.startedAt,
            durationMs: Date.now() - rec.startedAt,
          });
          log(`${kind === "video" ? "Video" : "Audio"} saved to the vault (SHA-256 ${item.sha256.slice(0, 8)}…).`);
          setStatus(`${kind === "video" ? "Video" : "Audio"} saved on this device.`);
          refreshVault();
        } catch (e) {
          setError(`Could not save the ${kind}: ${(e as Error).message}`);
        }
      };
      // If the user revokes permission or unplugs the device mid-recording, save what we have.
      stream.getTracks().forEach((t) =>
        t.addEventListener("ended", () => {
          if (recorder.state !== "inactive") recorder.stop();
        }),
      );

      recs.current[kind] = rec;
      recorder.start(1000);
      setRecording((prev) => ({ ...prev, [kind]: true }));
      if (kind === "video" && preview.current) {
        preview.current.srcObject = stream;
        void preview.current.play().catch(() => {});
      }
      log(`${kind === "video" ? "Video" : "Audio"} recording started.`);
      setStatus(`${kind === "video" ? "Video" : "Audio"} recording.`);
    } catch (e) {
      setError(describeMediaError(e, kind));
    } finally {
      setStarting(null);
    }
  }

  function toggleMedia(kind: MediaKind) {
    if (recording[kind]) {
      stopMedia(kind);
      log(`${kind === "video" ? "Video" : "Audio"} recording stopped.`);
    } else if (!starting) {
      void startMedia(kind);
    }
  }

  function captureLocation() {
    setError("");
    if (!("geolocation" in navigator)) {
      setError("Location is not supported on this device.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const item = await saveLocation({ sessionId: sessionRef.current, position });
          setLastFix(item);
          log(
            `Location pinned: ${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)} (±${Math.round(position.coords.accuracy)} m).`,
          );
          setStatus("Location saved on this device.");
          refreshVault();
        } catch (e) {
          setError(`Could not save the location: ${(e as Error).message}`);
        } finally {
          setLocating(false);
        }
      },
      (err) => {
        setLocating(false);
        setError(describeGeoError(err));
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 },
    );
  }

  function scrollToGuidance() {
    guidanceRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function openVault() {
    setShowVault(true);
    window.setTimeout(() => vaultRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  function onTile(id: TileId) {
    if (id === "video" || id === "audio") toggleMedia(id);
    else if (id === "location") captureLocation();
    else if (id === "evidence") openVault();
    else if (id === "legal") scrollToGuidance();
    else setShowEmergency((s) => !s);
  }

  const sessionCount = vault.filter((v) => v.sessionId === sessionId).length;
  const isRecording = recording.video || recording.audio;

  const tiles = [
    {
      id: "video",
      label: recording.video ? "Stop video" : "Record video",
      icon: Video,
      on: recording.video,
      busy: starting === "video",
      state: recording.video ? "Recording" : "Tap to start",
    },
    {
      id: "audio",
      label: recording.audio ? "Stop audio" : "Record audio",
      icon: Mic,
      on: recording.audio,
      busy: starting === "audio",
      state: recording.audio ? "Recording" : "Tap to start",
    },
    {
      id: "location",
      label: "Pin location",
      icon: MapPin,
      on: false,
      busy: locating,
      state: locating ? "Locating…" : lastFix ? "Pinned" : "Tap to pin",
    },
    {
      id: "evidence",
      label: "Evidence vault",
      icon: FileCheck2,
      on: false,
      busy: false,
      state: `${sessionCount} this session`,
    },
    {
      id: "legal",
      label: "Legal guidance",
      icon: Scale,
      on: false,
      busy: false,
      state: "Live",
    },
    {
      id: "emergency",
      label: "Emergency contacts",
      icon: PhoneCall,
      on: showEmergency,
      busy: false,
      state: showEmergency ? "Open" : "Tap to open",
    },
  ] satisfies { id: TileId; [k: string]: unknown }[];

  return (
    <AppShell>
      <header className="flex shrink-0 items-center gap-3 border-b border-panel-border px-4 py-3">
        <Link href="/home" aria-label="Back to home" className="flex h-10 w-10 items-center justify-center text-ink-dim">
          <ChevronLeft size={20} />
        </Link>
        <h1 className="flex-1 text-center text-base font-semibold text-ink">Protection Mode</h1>
        {isRecording && (
          <span className="flex items-center gap-1.5 text-[0.6875rem] font-semibold text-crimson-bright">
            <span className="h-2 w-2 animate-rec-blink rounded-full bg-crimson-bright" />
            REC
          </span>
        )}
        <AccessButton className="lg:hidden" />
      </header>

      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-5">
        {!active ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-void-3 ring-glow">
              <ShieldAlert size={34} className="text-crimson-bright" />
            </span>
            <div>
              <h1 className="font-display text-lg font-bold text-ink">Your safety companion</h1>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink-dim">
                Start a session for live rights guidance and a timestamped log. Record video,
                audio or your location only when you tap. Evidence stays on this device.
              </p>
            </div>
            <button
              onClick={startSession}
              className="mt-2 w-full max-w-xs rounded-xl bg-gradient-to-r from-crimson to-crimson-bright px-5 py-3.5 text-sm font-semibold text-ink shadow-[0_8px_24px_-6px_rgba(232,49,58,0.55)]"
            >
              Start Protection Mode
            </button>
            <button
              onClick={openVault}
              className="flex items-center gap-1.5 text-xs font-medium text-gold-bright"
            >
              <Lock size={12} aria-hidden /> Evidence vault ({vault.length})
            </button>
            <button
              onClick={() => setNotice("review")}
              className="max-w-xs text-[11px] text-ink-faint underline underline-offset-2"
            >
              Privacy notice (POPIA)
            </button>
          </div>
        ) : (
          <>
            <div className="card-glow rounded-2xl border border-panel-border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                    {isRecording ? (
                      <>
                        <span className="h-2 w-2 animate-rec-blink rounded-full bg-crimson-bright" />
                        Recording in progress
                      </>
                    ) : (
                      <>
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        Session active, not recording
                      </>
                    )}
                  </p>
                  <p className="font-display mt-1 text-2xl tabular-nums text-ink">
                    {formatTime(elapsed)}
                  </p>
                </div>
                <Radio size={28} className="text-gold-dim" />
              </div>
              <p className="mt-3 text-xs text-ink-dim">
                Your safety matters. I&apos;m with you. Everything stays on this device.
              </p>
              <video
                ref={preview}
                muted
                playsInline
                aria-label="Live camera preview"
                className={
                  "mt-3 aspect-video w-full rounded-xl bg-black object-cover " +
                  (recording.video ? "block" : "hidden")
                }
              />
            </div>

            {error && (
              <p
                role="alert"
                className="mt-3 rounded-xl border border-crimson/60 bg-crimson/10 px-3 py-2 text-xs text-ink"
              >
                {error}
              </p>
            )}

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {tiles.map(({ id, label, icon: Icon, on, busy, state }) => (
                <button
                  key={id}
                  onClick={() => onTile(id)}
                  disabled={busy}
                  aria-pressed={id === "video" || id === "audio" ? on : undefined}
                  className={
                    "card-glow flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-colors disabled:opacity-70 " +
                    (on ? "border-crimson-bright text-ink" : "border-gold-dim/40 text-ink")
                  }
                >
                  {busy ? (
                    <Loader2 size={18} className="animate-spin text-gold-bright" aria-hidden />
                  ) : (
                    <Icon
                      size={18}
                      aria-hidden
                      className={on ? "text-crimson-bright" : "text-gold-bright"}
                    />
                  )}
                  <span className="text-[0.625rem] font-medium leading-tight">{label}</span>
                  <span
                    className={
                      "text-[0.5625rem] uppercase tracking-wide " +
                      (on ? "text-crimson-bright" : "text-ink-faint")
                    }
                  >
                    {state}
                  </span>
                </button>
              ))}
            </div>

            {showEmergency && (
              <ul className="mt-3 flex flex-col gap-2" aria-label="Emergency contacts">
                {EMERGENCY.map((c) => (
                  <li key={c.number}>
                    <a
                      href={`tel:${c.number}`}
                      className="card-glow flex items-center justify-between rounded-xl border border-crimson/60 px-4 py-3"
                    >
                      <span className="text-sm text-ink">{c.label}</span>
                      <span className="font-display text-sm font-semibold text-crimson-bright">
                        {c.display ?? c.number}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {lastFix?.coords && (
              <p className="mt-3 text-center font-mono text-[11px] text-ink-dim">
                Last pin {lastFix.coords.latitude.toFixed(5)}, {lastFix.coords.longitude.toFixed(5)}{" "}
                (±{Math.round(lastFix.coords.accuracy)} m)
              </p>
            )}

            <button
              onClick={endSession}
              className="mt-4 w-full rounded-xl border border-crimson bg-crimson/10 px-5 py-3 text-sm font-semibold text-crimson-bright"
            >
              {isRecording ? "Stop recording and end session" : "End Session"}
            </button>

            <div ref={guidanceRef} className="mt-5 card-glow rounded-2xl border border-panel-border p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live Guidance
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                {GUIDANCE_TIPS[tipIndex]}
              </p>
            </div>

            <div className="mt-5 pb-2">
              <p className="mb-2 text-[0.6875rem] uppercase tracking-[0.2em] text-ink-faint">
                Session timeline
              </p>
              <ol className="flex flex-col gap-2 border-l border-panel-border pl-4">
                {events.map((ev, i) => (
                  <li key={i} className="text-xs text-ink-dim">
                    <span className="tabular-nums text-ink-faint">
                      {formatTime(Math.max(0, Math.floor((ev.at - startedAt) / 1000)))}
                    </span>{" "}
                    {ev.text}
                  </li>
                ))}
              </ol>
            </div>
          </>
        )}

        {showVault && (
          <section ref={vaultRef} aria-labelledby="vault-title" className="mt-5 pb-4">
            <div className="mb-2 flex items-center justify-between">
              <h2
                id="vault-title"
                className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-ink-faint"
              >
                <Lock size={11} aria-hidden /> Evidence vault, on this device
              </h2>
              <button
                onClick={() => setShowVault(false)}
                className="text-[11px] text-ink-faint hover:text-ink"
              >
                Hide
              </button>
            </div>
            <EvidenceVault items={vault} onChanged={refreshVault} />
          </section>
        )}
      </div>

      {notice && (
        <PopiaNotice mode={notice} onAccept={acceptNotice} onClose={() => setNotice(null)} />
      )}
    </AppShell>
  );
}
