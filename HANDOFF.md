# HANDOFF — ACHUZI#1  (update this at the end of every session)

_Last updated: 2026-12-01 · repo: github.com/wannationmedia/achuzi (private) · branch main_

## State (true now)
- Next.js 16 PWA, 8 routes: `/` welcome, `/home` (9-pillar dashboard), `/chat`, `/protection`,
  `/tools`, `/library`, `/profile`, plus `/manifest.webmanifest`.
- Brand: black/gold/crimson, Orbitron + Manrope (self-hosted), Anubis mark from owner artwork.
- NEW 2026-11-16: `LivingBackground` (canvas aurora + lattice + embers, pointer parallax,
  reduced-motion safe) mounted in `AppShell` and Welcome. `AnubisMark` is alive: breathing,
  spinning halo, eye glow + blink, headphone pulse, gaze lean; moods idle/listening/thinking/speaking.
  Chat header Anubis goes "thinking" while a reply is being typed.
- NEW 2026-12-01: REAL AI CHAT. `src/app/api/chat/route.ts` (POST, streams plain text) calls a
  local Ollama server; default model `llama3.2` (owner's choice). Config is server-side only:
  `OLLAMA_BASE_URL` (default http://127.0.0.1:11434), `OLLAMA_MODEL` (see `.env.example`).
  Persona + multilingual + safety rules in `src/lib/ai/system-prompt.ts` (per pillar topic).
  Chat UI streams tokens; Anubis + header go thinking -> speaking -> idle. If Ollama is down,
  the old scripted replies are used as an "Offline reply" fallback (`companion-replies.ts`).
  Verified with a mock Ollama (NDJSON) server; not yet tested against a real model.
- Protection Mode is UI-only (no real camera/mic/GPS yet).
- `metadataBase` in `src/app/layout.tsx` is a placeholder domain: replace with the real URL.

## Next steps (do ONE per session, in this order)
1. DONE (2026-12-01): real AI chat via local Ollama. Follow-ups: stop button, chat history in
   IndexedDB, rate limiting before any public deploy, tier gating (Standard vs Pro/Elite).
2. Protection Mode real capture: MediaRecorder (audio/video), Geolocation, IndexedDB evidence
   vault, explicit permission prompts, POPIA notice.
3. Language switching (EN / Tshivenda / Sepedi / Xitsonga / Siswati) via i18n dictionary.
4. Voice: Web Speech API input, TTS output with Anubis `speaking` mood.
5. Service worker (offline shell) + install prompt.
6. Deploy (Vercel or Cloudflare), custom domain, then wrap native (Capacitor/Expo) for iOS/Android,
   Tauri/Electron for Windows/Mac/Linux.

## Run the AI chat on Windows (PowerShell, in the repo folder)
`winget install Ollama.Ollama` -> `ollama pull llama3.2` -> `npm install` -> `npm run dev`
-> open http://localhost:3000/chat. Ollama must be running (tray icon) for live answers.

## Gotchas already paid for
- Stale server: after `npm run build` ALWAYS restart `next start` (old HTML pointed at deleted
  CSS hash -> zero styling -> image filled the screen). Not a code bug.
- `next lint` is broken in 16.4: use `npx eslint .`.
- `npm run start -- -p 4100` (double dash) to pass the port.
- Google Fonts unreachable in sandbox: keep @fontsource.
- Sandbox GitHub: repo creation is blocked; owner creates empty repo, then `add_repo` + push.
- `new Date()` in client render breaks prerender: compute in `useEffect`.

## Verify recipe (cheap)
`rm -rf .next && npm run build 2>&1 | tail -20` -> restart server -> Playwright `evaluate()`
for geometry; at most one screenshot.
