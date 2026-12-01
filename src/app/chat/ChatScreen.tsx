"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, Camera, Mic, Keyboard, Send, Shield } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AnubisMark } from "@/components/AnubisMark";
import { openingLine, nextReply, resolveTopic } from "@/lib/companion-replies";

type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
  /** True when the AI engine was unreachable and a built-in reply was used. */
  offline?: boolean;
};

const SUGGESTIONS = [
  "Explain my rights",
  "Summarize a document",
  "Plan my day",
  "Help me learn something",
  "Find opportunities",
  "Stay safe with me",
];

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function ChatScreen() {
  const params = useSearchParams();
  const topic = resolveTopic(params.get("topic"));
  const initialQuery = params.get("q");

  const [messages, setMessages] = useState<Message[]>(() => [
    { id: uid(), role: "assistant", text: openingLine(topic) },
  ]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<"idle" | "thinking" | "speaking">("idle");
  const turnRef = useRef(0);
  const hasSentInitial = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const busy = status !== "idle";

  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const userMsg: Message = { id: uid(), role: "user", text: trimmed };
    const replyId = uid();
    // The opening greeting is UI only; the model gets the real conversation.
    const history = [...messages.slice(1), userMsg].map((m) => ({
      role: m.role,
      content: m.text,
    }));
    setMessages((prev) => [...prev, userMsg]);
    setDraft("");
    setStatus("thinking");

    const controller = new AbortController();
    abortRef.current = controller;
    let received = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, topic }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) throw new Error(`chat ${res.status}`);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        received += decoder.decode(value, { stream: true });
        if (!received) continue;
        const snapshot = received;
        setStatus("speaking");
        setMessages((prev) =>
          prev.some((m) => m.id === replyId)
            ? prev.map((m) => (m.id === replyId ? { ...m, text: snapshot } : m))
            : [...prev, { id: replyId, role: "assistant", text: snapshot }],
        );
      }
      if (!received.trim()) throw new Error("empty reply");
    } catch (err) {
      if (controller.signal.aborted) return;
      console.warn("[chat] falling back to offline reply:", err);
      if (!received.trim()) {
        const reply = nextReply(topic, turnRef.current);
        turnRef.current += 1;
        setMessages((prev) => [
          ...prev.filter((m) => m.id !== replyId),
          { id: replyId, role: "assistant", text: reply, offline: true },
        ]);
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setStatus("idle");
    }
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
  }, [messages, status]);

  return (
    <AppShell>
      <header className="flex shrink-0 items-center gap-3 border-b border-panel-border px-4 py-3">
        <Link href="/home" aria-label="Back" className="text-ink-dim">
          <ChevronLeft size={20} />
        </Link>
        <AnubisMark size={34} mood={status} />
        <div className="flex-1">
          <p className="text-sm font-semibold text-ink">ACHUZI#1</p>
          <p className="flex items-center gap-1 text-[11px] text-ink-faint">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {status === "thinking"
              ? "Thinking…"
              : status === "speaking"
                ? "Speaking…"
                : "Online · Always With You"}
          </p>
        </div>
        <Link
          href="/protection"
          aria-label="Protection Mode"
          className="flex items-center gap-1 rounded-full border border-crimson-dim px-2.5 py-1 text-[11px] text-crimson-bright"
        >
          <Shield size={12} />
          Protect
        </Link>
      </header>

      <div
        ref={scrollRef}
        role="log"
        aria-label="Conversation with ACHUZI"
        aria-busy={busy}
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
        {messages.map((m) => (
          <ChatBubble key={m.id} role={m.role} text={m.text} offline={m.offline} />
        ))}
        {status === "thinking" && <TypingBubble />}

        {messages.length <= 1 && (
          <div className="mt-2 flex flex-col gap-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink-faint">
              How can I help you today?
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="card-glow rounded-xl border border-panel-border px-3 py-2.5 text-left text-xs text-ink-dim transition-colors hover:border-gold-dim hover:text-ink"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="flex shrink-0 items-center gap-2 border-t border-panel-border bg-void-2/80 px-3 py-3"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
      >
        <IconButton label="Attach photo or document">
          <Camera size={16} />
        </IconButton>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask ACHUZI anything..."
          className="flex-1 rounded-full border border-panel-border bg-void px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint outline-none focus:border-gold-dim"
        />
        <IconButton label="Tap to speak (voice input coming soon)">
          <Mic size={16} />
        </IconButton>
        {draft.trim() ? (
          <button
            type="submit"
            aria-label="Send"
            disabled={busy}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-crimson to-crimson-bright text-ink"
          >
            <Send size={16} />
          </button>
        ) : (
          <IconButton label="Switch to keyboard">
            <Keyboard size={16} />
          </IconButton>
        )}
      </form>
    </AppShell>
  );
}

function IconButton({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-panel-border text-ink-dim transition-colors hover:border-gold-dim hover:text-gold-bright"
    >
      {children}
    </button>
  );
}

function ChatBubble({
  role,
  text,
  offline,
}: {
  role: Message["role"];
  text: string;
  offline?: boolean;
}) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={
          "max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed " +
          (isUser
            ? "bg-gradient-to-br from-crimson to-crimson-bright text-ink rounded-br-sm"
            : "card-glow border border-panel-border text-ink-dim rounded-bl-sm")
        }
      >
        <span className="whitespace-pre-wrap">{text}</span>
        {offline && (
          <span className="mt-1 block text-[10px] uppercase tracking-[0.15em] text-ink-faint">
            Offline reply &middot; AI engine not connected
          </span>
        )}
      </div>
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="flex justify-start">
      <div className="card-glow flex items-center gap-1 rounded-2xl rounded-bl-sm border border-panel-border px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-bright"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
