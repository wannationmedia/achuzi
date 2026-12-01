import { resolveTopic } from "@/lib/companion-replies";
import { systemPrompt } from "@/lib/ai/system-prompt";

/**
 * POST /api/chat — streams ACHUZI's answer as plain text.
 *
 * Default backend: a local Ollama server (nothing leaves the machine).
 *   OLLAMA_BASE_URL  default http://127.0.0.1:11434
 *   OLLAMA_MODEL     default llama3.2
 * All config is server-side only; the browser never sees it.
 */

const OLLAMA_BASE_URL = (process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434").replace(/\/+$/, "");
const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? "llama3.2";

const MAX_MESSAGES = 30;
const MAX_CHARS = 4000;

type ChatMessage = { role: "user" | "assistant"; content: string };

function parseMessages(raw: unknown): ChatMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const out: ChatMessage[] = [];
  for (const m of raw.slice(-MAX_MESSAGES)) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    out.push({ role, content: content.slice(0, MAX_CHARS) });
  }
  return out[out.length - 1].role === "user" ? out : null;
}

function jsonError(status: number, error: string) {
  return Response.json({ error }, { status });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonError(400, "Invalid JSON body.");
  }
  const { messages: rawMessages, topic: rawTopic } = (body ?? {}) as Record<string, unknown>;
  const messages = parseMessages(rawMessages);
  if (!messages) return jsonError(400, "messages must be a non-empty list ending with a user message.");
  const topic = resolveTopic(typeof rawTopic === "string" ? rawTopic : null);

  let upstream: Response;
  try {
    upstream = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        stream: true,
        messages: [{ role: "system", content: systemPrompt(topic) }, ...messages],
      }),
      signal: req.signal,
    });
  } catch {
    return jsonError(503, "The AI engine is not reachable. Is Ollama running?");
  }
  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    console.error(`[api/chat] Ollama ${upstream.status}: ${detail.slice(0, 300)}`);
    const hint = upstream.status === 404 ? ` Run: ollama pull ${OLLAMA_MODEL}` : "";
    return jsonError(502, `The AI engine returned an error.${hint}`);
  }

  // Ollama streams NDJSON ({"message":{"content":"..."},"done":false}); turn it into plain text.
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const reader = upstream.body.getReader();
  let buffer = "";

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const { value, done } = await reader.read();
        if (done) {
          controller.close();
          return;
        }
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const chunk = JSON.parse(line) as { message?: { content?: string }; error?: string };
          if (chunk.error) throw new Error(chunk.error);
          if (chunk.message?.content) controller.enqueue(encoder.encode(chunk.message.content));
        }
      } catch (err) {
        console.error("[api/chat] stream failed:", err);
        controller.error(err);
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
