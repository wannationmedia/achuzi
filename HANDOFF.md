# HANDOFF — ACHUZI#1  (update this at the end of every session)

_Last updated: 2026-12-01 (round 3) · repo: github.com/wannationmedia/achuzi (private) · branch claude/project-thread-wmp5fy (PR to main)_

## State (true now)
- Next.js 16 PWA, 8 routes: `/` welcome, `/home` (9-pillar dashboard), `/chat`, `/protection`,
  `/tools`, `/library`, `/profile`, plus `/manifest.webmanifest`.
- Brand: black/gold/crimson, Orbitron + Manrope (self-hosted), Anubis mark from owner artwork.
- NEW 2026-11-16: `LivingBackground` (canvas aurora + lattice + embers, pointer parallax,
  reduced-motion safe) mounted in `AppShell` and Welcome. `AnubisMark` is alive: breathing,
  spinning halo, eye glow + blink, headphone pulse, gaze lean; moods idle/listening/thinking/speaking.
  Chat header Anubis goes "thinking" while a reply is being typed.
- NEW 2026-12-01 (design pass to match owner mockups, refs in project files `references/`):
  - Welcome = full-bleed Anubis portrait (`public/brand/anubis-portrait.jpg`, cropped from poster),
    metallic gold/crimson `Wordmark`, waveform motif, pill buttons. Laptop = two columns.
  - Home: two-line greeting, pill search + crimson mic, pill tabs, icon-only pillar cards
    (gold/crimson), "Your WANNATION ecosystem" strip (`src/lib/ecosystem.ts`, all "Soon/Planned").
  - Chat: big Anubis empty state, voice-first bar (Web Speech API if available, falls back to
    keyboard), Listen button per reply, optional Braille line (`src/lib/braille.ts`).
  - Laptop (lg+): `SideNav` rail like WANNATION OS; bottom tabs hidden.
  - ALWAYS-ON FREE accessibility + language: `AccessSheet` (native <dialog>, Alt+A) opened from
    `AccessButton` in every header. Text size, high contrast, easy-read font (Atkinson
    Hyperlegible), reduce motion, larger buttons, read replies aloud, Braille. Prefs in
    localStorage (`src/lib/prefs.ts`), applied pre-paint by `src/lib/prefs-boot.ts`.
  - Languages (`src/lib/languages.ts`): 12 SA official incl. SASL + 17 African = free;
    world languages = Pro (locked on free tier). UI i18n in `src/lib/i18n.ts`: English full,
    Tshivenda greetings DRAFT (needs native review), others fall back to English.
  - Pinch-zoom re-enabled (removed maximumScale), skip link, focus rings, all text sizes in rem.
  - Profile shows Free/Pro/Elite plan cards. Plan for integrations: `docs/ECOSYSTEM-PLAN.md`.
- NEW 2026-12-01 (round 2, owner decisions): Arabic FREE; French/Portuguese/world = Pro and up.
  Added siSwati (Eswatini) ss-SZ, Sesotho (Lesotho) st-LS, Setswana (Botswana) tn-BW, Karanga.
  Tshivenḓa = CORE language (badge). Prefs `age` / `address` / `vendaGreeting` drive respect:
  `isRespectful()` (respect unless young or user picks Familiar). Home shows "Vho-<name>" in
  Tshivenḓa when respectful. AI speaking rules (inwi/iwe, ni/vho vs u/wo, Vho-, Ndaa/Aa,
  orthography ḓḽṅṋṱ) in `src/lib/ai/speaking-guide.ts` — DRAFT, needs native review.
  TODO after PR #1 merges: route.ts appends `speakingGuide({lang, respectful, age, vendaGreeting})`
  to `systemPrompt(topic)`; ChatScreen sends those prefs in the request body.
- Run modes: `output: "standalone"`, `Dockerfile`, `docker-compose.yml` profiles local / hybrid /
  web (env OLLAMA_BASE_URL, same as PR #1). Owner steps (PowerShell) in `docs/RUN.md`.
  Standalone server verified here; Docker image NOT built here (no Docker daemon in sandbox).
- NEW 2026-12-01 (round 3, "2036" motion pass; owner said localhost was blank and the look amateur):
  - Blank-page fix: Tailwind now via `@tailwindcss/postcss` (`postcss.config.mjs`), the custom
    turbopack CSS loader is gone. Fixed port 3100 (`npm run dev|start|achuzi`), so it never
    collides with the owner's WANNATION OS on 3000/3001. `src/app/error.tsx` = branded error
    screen instead of a white page; `<noscript>` message in layout.
  - Motion system at the end of `globals.css` (one easing family `--ease-out/--ease-spring`):
    `.rise` staggered entrance (`style={{"--i": n}}`, fill-mode BACKWARDS so hover transforms
    still work), `.page-enter` via `src/app/template.tsx`, glass `.card-glow` (redefined:
    blur + gold hairline), `.spot` pointer spotlight driven by
    `src/components/motion/SpotlightGroup.tsx`, `.sheen` light sweep (needs a child
    `<span class="sheen-band">`), `.aura` turning edge on search, `OrbitHalo` rings around chat
    Anubis (spin speed follows mood), `.mic-core` ripples while listening, floating glass dock
    with sliding pill (`BottomNav`), sliding tab pill on Home, film grain + vignette in layout,
    shimmering gold `Wordmark animate`. All off under prefers-reduced-motion / data-motion=reduce
    (verified: every `.rise` opacity 1, animation none).
  - Anubis is the only ACHUZI logo (never the WANNATION bull).
  - Screens: /mnt/project-files/achuzi-2036-phone-2026-12-01.png, achuzi-2036-laptop-2026-12-01.png
- Chat replies are SIMULATED (`src/lib/companion-replies.ts`). Protection Mode is UI-only
  (no real camera/mic/GPS yet).
- `metadataBase` in `src/app/layout.tsx` is a placeholder domain: replace with the real URL.

## Next steps (do ONE per session, in this order)
1. Model Router + real chat (see docs/ECOSYSTEM-PLAN.md §4): `/api/chat` streaming, Ollama
   first, language from prefs in system prompt, Anubis `speaking` while streaming.
2. Protection Mode real capture: MediaRecorder (audio/video), Geolocation, IndexedDB evidence
   vault, explicit permission prompts, POPIA notice.
3. Translation packs for UI strings (dictionary exists), reviewed by native speakers.
4. Voice: Web Speech API input, TTS output with Anubis `speaking` mood.
5. Service worker (offline shell) + install prompt.
6. Deploy (Vercel or Cloudflare), custom domain, then wrap native (Capacitor/Expo) for iOS/Android,
   Tauri/Electron for Windows/Mac/Linux.

## Gotchas already paid for
- `pkill -f "next start"` does NOT kill the server (process is `next-server`). Use
  `fuser -k 3100/tcp`. Otherwise you test the old build (EADDRINUSE in server.log).
- Tailwind v4 utilities live in a CSS layer: plain CSS in globals.css beats them. Don't set
  height/width in custom classes you also size with utilities.
- Stale server: after `npm run build` ALWAYS restart `next start` (old HTML pointed at deleted
  CSS hash -> zero styling -> image filled the screen). Not a code bug.
- `next lint` is broken in 16.4: use `npx eslint .`.
- Port is fixed at 3100 in package.json scripts.
- Google Fonts unreachable in sandbox: keep @fontsource.
- Sandbox GitHub: repo creation is blocked; owner creates empty repo, then `add_repo` + push.
- `new Date()` in client render breaks prerender: compute in `useEffect`.

## Verify recipe (cheap)
`rm -rf .next && npm run build 2>&1 | tail -20` -> restart server -> Playwright `evaluate()`
for geometry; at most one screenshot.
