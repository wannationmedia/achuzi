"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import clsx from "clsx";
import { ChevronLeft, Camera, Mic, Keyboard, Send, Shield, Volume2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AnubisMark, type AnubisMood } from "@/components/AnubisMark";
import { OrbitHalo } from "@/components/motion/OrbitHalo";
import { AccessButton } from "@/components/AccessSheet";
import { Waveform } from "@/components/Waveform";
import { Wordmark } from "@/components/Wordmark";
import { openingLine, nextReply, resolveTopic } from "@/lib/companion-replies";
import { speak, usePrefs, useT } from "@/lib/prefs";
import { toBraille } from "@/lib/braille";

type Message = { id: string; role: "user" | "assistant"; text: string };

const SUGGESTIONS = [
  "Explain my rights",
  "Summarize a document",
  "Plan my day",
  "Help me learn something",
  "Find opportunities",
  "Stay safe with me",
];

/* Minimal typing for the Web Speech API (not in TS DOM lib everywhere). */
type Recognition = {
  lang: string;
  interimResults: boolean;
  start(): void;
  stop(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};
function getRecognition(): Recognition | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, new () => Recognition>;
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function ChatScreen() {
  const params = useSearchParams();
  const topic = resolveTopic(params.get("topic"));
  const initialQuery = params.get("q");
  const prefs = usePrefs();
  const t = useT();

  const [messages, setMessages] = useState<Message[]>(() => [
    { id: uid(), role: "assistant", text: openingLine(topic) },
  ]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const [mode, setMode] = useState<"voice" | "text">("voice");
  const [notice, setNotice] = useState<string | null>(null);
  const turnRef = useRef(0);
  const hasSentInitial = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recRef = useRef<Recognition | null>(null);

  const mood: AnubisMood = listening ? "listening" : typing ? "thinking" : "idle";
  const fresh = messages.length <= 1 && !typing;

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { id: uid(), role: "user", text: trimmed }]);
    setDraft("");
    setTyping(true);
    window.setTimeout(() => {
      const reply = nextReply(topic, turnRef.current);
      turnRef.current += 1;
      setMessages((prev) => [...prev, { id: uid(), role: "assistant", text: reply }]);
      setTyping(false);
      if (prefs.speakReplies) speak(reply, prefs.lang);
    }, 600 + Math.random() * 500);
  }

  function startVoice() {
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const rec = getRecognition();
    if (!rec) {
      setMode("text");
      setNotice("Voice input isn't available in this browser yet, so you can type instead.");
      window.setTimeout(() => inputRef.current?.focus(), 50);
      return;
    }
    rec.lang = prefs.lang;
    rec.interimResults = false;
    rec.onresult = (e) => send(e.results[0]?.[0]?.transcript ?? "");
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setNotice(null);
    setListening(true);
    rec.start();
  }

  useEffect(() => {
    if (initialQuery && !hasSentInitial.current) {
      hasSentInitial.current = true;
      send(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  return (
    <AppShell>
      <header className="grid shrink-0 grid-cols-[auto_1fr_auto] items-center gap-2 px-3 pb-2 pt-3">
        <Link href="/home" aria-label="Back to home" className="flex h-10 w-10 items-center justify-center rounded-full text-ink-dim hover:text-ink">
          <ChevronLeft size={22} />
        </Link>
        <div className="flex flex-col items-center">
          {fresh ? <Wordmark size="sm" animate /> : (
            <span className="flex items-center gap-2">
              <AnubisMark size={28} mood={mood} />
              <Wordmark size="sm" />
            </span>
          )}
          <p className="mt-1 flex items-center gap-1 text-[0.6875rem] text-ink-faint" aria-live="polite">
            <span className={clsx("live-dot", listening && "crimson")} aria-hidden />
            {listening ? "Listening…" : typing ? "Thinking…" : "Online · Always With You"}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <AccessButton className="lg:hidden" />
          <Link
            href="/protection"
            aria-label="Protection Mode"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-crimson-dim text-crimson-bright hover:bg-crimson/10"
          >
            <Shield size={16} />
          </Link>
        </div>
      </header>

      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation with ACHUZI"
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4 lg:px-8"
      >
        {fresh ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <OrbitHalo size={176} speed={mood === "thinking" ? 0.25 : mood === "idle" ? 1 : 0.55} className="fade-in -my-6">
              <AnubisMark size={176} mood={mood} pulse />
            </OrbitHalo>
            <p className="sr-only">{messages[0].text}</p>
            <h1 className="rise mt-4 text-xl font-semibold tracking-tight text-ink lg:text-2xl" style={{ ["--i" as string]: 2 }}>
              {t("chat.help")}
            </h1>
            <div className="mt-5 grid w-full max-w-sm grid-cols-2 gap-2 lg:max-w-lg">
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  style={{ ["--i" as string]: 3 + i * 0.5 }}
                  className="card-glow sheen rise rounded-full px-3 py-2.5 text-xs text-ink-dim transition-colors duration-300 hover:text-ink"
                >
                  <span className="sheen-band" aria-hidden />
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((m) => (
              <ChatBubble key={m.id} message={m} braille={prefs.braille} lang={prefs.lang} />
            ))}
            {typing && <TypingBubble />}
          </>
        )}
      </div>

      {notice && (
        <p role="status" className="mx-4 mb-2 rounded-xl border border-gold-dim/40 bg-gold-dim/10 px-3 py-2 text-xs text-gold-bright">
          {notice}
        </p>
      )}

      {mode === "voice" ? (
        <div className="shrink-0 px-4 pb-3 pt-1">
          <div className="flex items-center justify-between gap-2">
            <RoundButton label="Attach photo or document"><Camera size={18} /></RoundButton>
            <Waveform bars={13} className={clsx("h-8 flex-1 justify-end", !listening && "opacity-50")} />
            <button
              type="button"
              onClick={startVoice}
              aria-pressed={listening}
              aria-label={listening ? "Stop listening" : "Tap to speak to ACHUZI"}
              className={clsx(
                "mic-core flex h-[4.75rem] w-[4.75rem] shrink-0 items-center justify-center rounded-full border-2 border-crimson-bright text-crimson-bright transition-colors duration-300",
                listening
                  ? "is-live bg-[radial-gradient(circle_at_35%_30%,#ff7a7e,#e8313a_55%,#8c1017)] text-ink shadow-[0_0_48px_rgba(232,49,58,0.85)]"
                  : "bg-[radial-gradient(circle_at_35%_30%,rgba(255,90,95,0.25),rgba(6,4,7,0.9)_65%)]"
              )}
            >
              <span className="ripple" aria-hidden />
              <span className="ripple" aria-hidden />
              <span className="ripple" aria-hidden />
              <Mic size={28} />
            </button>
            <Waveform bars={13} className={clsx("h-8 flex-1", !listening && "opacity-50")} />
            <RoundButton label="Type instead" onClick={() => { setMode("text"); window.setTimeout(() => inputRef.current?.focus(), 50); }}>
              <Keyboard size={18} />
            </RoundButton>
          </div>
          <p className="mt-2 text-center text-xs text-ink-faint">{t("chat.footer")}</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
          className="flex shrink-0 items-center gap-2 border-t border-gold-dim/15 bg-void/60 px-3 py-3 backdrop-blur-xl"
        >
          <RoundButton label="Attach photo or document"><Camera size={16} /></RoundButton>
          <label htmlFor="chat-input" className="sr-only">Message ACHUZI</label>
          <input
            id="chat-input"
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t("ask.placeholder")}
            className="min-w-0 flex-1 rounded-full border border-panel-border bg-void px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint outline-none focus:border-gold-dim"
          />
          {draft.trim() ? (
            <button
              type="submit"
              aria-label="Send"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-crimson-bright to-crimson text-ink"
            >
              <Send size={16} />
            </button>
          ) : (
            <RoundButton label="Talk instead" onClick={() => setMode("voice")}>
              <Mic size={16} />
            </RoundButton>
          )}
        </form>
      )}
    </AppShell>
  );
}

function RoundButton({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-panel-border bg-void-2/70 text-ink-dim transition-colors hover:border-gold-dim hover:text-gold-bright"
    >
      {children}
    </button>
  );
}

function ChatBubble({ message, braille, lang }: { message: Message; braille: boolean; lang: string }) {
  const isUser = message.role === "user";
  return (
    <div className={clsx("flex", isUser ? "msg-in-right justify-end" : "msg-in-left justify-start")}>
      <div
        className={clsx(
          "max-w-[84%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "rounded-br-sm bg-[linear-gradient(135deg,#ff5a5f,#e8313a_55%,#a3121a)] text-ink shadow-[0_12px_30px_-12px_rgba(232,49,58,0.8),inset_0_1px_0_rgba(255,255,255,0.2)]"
            : "card-glow rounded-bl-sm text-ink"
        )}
      >
        <span className="sr-only">{isUser ? "You said: " : "ACHUZI said: "}</span>
        {message.text}
        {!isUser && braille && (
          <p aria-hidden className="mt-2 break-all border-t border-panel-border pt-2 text-base leading-snug tracking-wider text-gold-bright">
            {toBraille(message.text)}
          </p>
        )}
        {!isUser && (
          <button
            type="button"
            onClick={() => speak(message.text, lang)}
            aria-label="Read this answer aloud"
            className="mt-1.5 flex items-center gap-1 text-[0.6875rem] text-ink-faint hover:text-gold-bright"
          >
            <Volume2 size={12} aria-hidden /> Listen
          </button>
        )}
      </div>
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="msg-in-left flex justify-start" aria-label="ACHUZI is typing">
      <div className="card-glow flex items-center gap-1 rounded-2xl rounded-bl-sm px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-bright" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  );
}
