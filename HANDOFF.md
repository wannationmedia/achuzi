# HANDOFF — ACHUZI#1  (update this at the end of every session)

_Last updated: 2026-12-22 · repo: github.com/wannationmedia/achuzi · PR #3 integration branch_

## State (true now)
- Next.js 16 PWA, 8 routes: `/` welcome, `/home` (9-pillar dashboard), `/chat`, `/protection`,
  `/tools`, `/library`, `/profile`, plus `/manifest.webmanifest`.
- Brand: black/gold/crimson, Orbitron + Manrope (self-hosted), Anubis mark from owner artwork.
- NEW 2026-11-16: `LivingBackground` (canvas aurora + lattice + embers, pointer parallax,
  reduced-motion safe) mounted in `AppShell` and Welcome. `AnubisMark` is alive: breathing,
  spinning halo, eye glow + blink, headphone pulse, gaze lean; moods idle/listening/thinking/speaking.
  Chat header Anubis goes "thinking" while a reply is being typed.
- Chat replies are SIMULATED (`src/lib/companion-replies.ts`).
- NEW 2026-12-22 (PR #3 interface and accessibility integration):
  - Owner mockup direction: full-bleed Anubis welcome, two-column laptop layout, responsive
    voice-first chat, motion system, navigation, and the ACHUZI-only Anubis identity.
  - Accessibility controls are free and always available: text sizing, high contrast,
    readable font, reduced motion, larger targets, speech output, Braille and keyboard path.
  - Language catalogue includes South African official languages (including SASL), wider
    African languages and Arabic as free; French, Portuguese and other world languages are
    Pro. Tshivenḓa interface/speaking strings remain drafts requiring native-speaker review.
  - Dockerfile and local / hybrid / web Compose profiles are scaffolding only. Real AI chat
    remains simulated until the separate backend is merged and verified.
  - Local/on-device/Ollama/LAN model execution is Elite-only. Cloud/BYO providers are not
    automatically tier-locked by that local inference rule. Every local model request must
    be checked server-side; UI plan cards and localStorage preferences are not enforcement.
- NEW 2026-12-01: Protection Mode captures REAL evidence. Video (camera+mic), audio and a GPS
  pin start ONLY on tap (starting a session switches nothing on). Saved on-device in IndexedDB
  (`src/lib/evidence-vault.ts`, db `achuzi-evidence`) with a SHA-256 fingerprint per item;
  vault UI can play, save a copy to Downloads, delete one, delete all. POPIA notice
  (`src/app/protection/PopiaNotice.tsx`) gates first use; consent key
  `achuzi.popia.protection.v1` in localStorage (bump version if the text changes).
  Emergency tile: SAPS 10111, 112, GBV 0800 428 428 as tel: links. Verified with Playwright
  fake devices: 3 items saved, zero off-device requests.
- OWNER TODO: fill `INFORMATION_OFFICER_CONTACT` in PopiaNotice.tsx (hidden while empty).
- Known limit: recordings are held in memory until Stop; if the app is killed mid-recording,
  that clip is lost. Next hardening: write 1s chunks to IndexedDB as they arrive.
- `metadataBase` in `src/app/layout.tsx` is a placeholder domain: replace with the real URL.

## Next steps (do ONE per session, in this order)
1. Implement the real AI backend with streaming and server-side model selection. Enforce the
   Elite entitlement on every on-device/Ollama/LAN model route and preserve cloud/BYO access
   independently. Add direct API denial tests before merging the local-model adapter.
2. Harden Protection Mode: persist recording chunks during capture, add encrypted-at-rest
   storage / secure export, set the Information Officer contact, and test recovery/deletion.
3. Have native speakers review Tshivenda UI and speaking-guide strings; expand other
   African-language UI packs without charging for language access.
4. Finish voice input/TTS with explicit microphone permission, and offline shell/install.
5. Complete WANid identity and subscription entitlement integration before public release.
6. Deploy (Vercel or Cloudflare), custom domain, then wrap native (Capacitor/Expo) for iOS/Android,
   Tauri/Electron for Windows/Mac/Linux.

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
