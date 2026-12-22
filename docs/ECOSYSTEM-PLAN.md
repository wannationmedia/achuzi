# ACHUZI#1 Ecosystem Plan (draft for owner sign-off)

_Written 2026-12-01. Nothing here is built yet except the UI placeholders
(`src/lib/ecosystem.ts`) and the always-on accessibility + language layer._

## 1. Principles (fixed)
- **Phone first** (Android + iOS), then laptop. One codebase: this Next.js PWA,
  wrapped with **Capacitor** for the app stores and **Tauri** for Windows/Mac/Linux.
- **Local first, private by default.** The user's data and memory live on their
  device. Nothing leaves without explicit consent (POPIA). Open-source first.
- **Always free:** accessibility (Braille, voice, contrast, text size, easy-read
  font, SASL) and every South African + African language.
- **Pro / Elite:** world languages, autonomous tasks, cross-device control.

## 2. Architecture in one picture

```
 ┌───────────── ACHUZI app (phone / laptop) ─────────────┐
 │  UI  ·  Accessibility + i18n layer (always on, free)   │
 │                                                       │
 │  Companion ("Jarvis" core)                             │
 │   ├─ Model Router ── cloud / BYO (explicit consent)     │
 │   │                ├ on-device (Elite entitlement)      │
 │   │                └ Ollama / LAN (Elite entitlement)   │
 │   ├─ Second Brain ── encrypted local store + embeddings │
 │   ├─ Workflows ───── tools, schedules, background jobs  │
 │   └─ Connectors ──── WANBOT · WANNATION OS · WANbeat ·  │
 │                      Thizwan Podcast · (more WAN apps)  │
 └───────────────────────────────────────────────────────┘
```

### Model Router (bring your own models)
- One small interface: `chat(messages, {stream, tools})`. Every backend speaks
  the **OpenAI-compatible** chat format, so Ollama, LM Studio, llama.cpp server,
  vLLM and hosted APIs all plug in the same way.
- **Local inference is Elite-only**: on-device models, Ollama, LAN endpoints and any
  local-model-powered capabilities must pass a server-side entitlement check on every
  platform. The UI or a local preference flag is never the authority.
- Cloud and BYO providers are not locked by the local-inference rule. They require
  explicit user choice/consent and must honour each provider's own billing and spend limits.
- Do not silently fall back between local and hosted execution. Tell the user where a
  request will run before sending it.
- Keys are stored encrypted on the device only, never on our servers.
- The selected language goes into every system prompt, so the companion
  answers in Tshivenḓa, isiZulu, Kiswahili, etc.

### Jarvis core + Second Brain
- **Second Brain** = notes, chats, documents, podcast transcripts and
  Protection Mode logs, indexed with a local embedding model. Storage:
  IndexedDB (web/phone) / SQLite (desktop). Optional encrypted sync between the
  user's own devices.
- **Workflows** = "when X, do Y" recipes (reminders, summaries, daily brief,
  file tidy-up). Standard tier: suggestions only (conversation). Pro/Elite:
  runs them autonomously, including overnight, with an approval log.

### Connectors
| Connector | What ACHUZI does with it | How |
|---|---|---|
| **WANBOT** | Hands off real tasks (book, post, file, follow up); shows status | WANBOT authenticated REST API with per-user keys (in progress); ACHUZI is a client. Pro+ |
| **WANNATION OS** | One login (WANid), app launcher, wallet (WANpay), notifications | OAuth/OIDC via WANid; deep links into each WAN app |
| **WANbeat** | Play, discover, "make me a playlist", artist stats for creators | WANbeat API; offline cache for data-light listening |
| **Thizwan Podcast** | Latest episodes, play, summaries, ask-the-episode | RSS + transcripts into the Second Brain |
| Other WAN apps | WANnews, WANtv, WANmic, WANstore, WANjobs, WANacademy, WANevents... | Same connector pattern, added one at a time |

## 3. Tiers (proposal)
| | Free | Pro | Elite |
|---|---|---|---|
| Conversational companion | ✓ | ✓ | ✓ |
| All SA + African languages | ✓ | ✓ | ✓ |
| Full accessibility (Braille, voice, SASL) | ✓ | ✓ | ✓ |
| Protection Mode | ✓ | ✓ | ✓ |
| World languages | | ✓ | ✓ |
| Cloud / BYO models (explicit consent; provider costs apply) | ✓ | ✓ | ✓ |
| On-device, Ollama and LAN inference | | | ✓ |
| Autonomous tasks while away | | ✓ | ✓ |
| Control across phone, gadgets + PC, overnight jobs | | | ✓ |

## 4. Build order (one per session)
1. **Model Router + real chat**: `/api/chat` streaming and a language-aware system
   prompt. Cloud/BYO routes are available independently of the local-model rule;
   on-device, Ollama and LAN routes must be server-gated to Elite before execution.
   Anubis "speaking" mood while streaming.
2. **Second Brain v1**: save chats/notes locally, search them, "remember this".
3. **Protection Mode real capture** (camera, mic, GPS, evidence vault).
4. **WANNATION OS login (WANid)** + Pro/Elite plan gating.
5. **WANBOT connector** (needs WANBOT's API/MCP details).
6. **WANbeat + Thizwan Podcast** connectors.
7. **Native wrappers**: Capacitor (Android/iOS), Tauri desktop with browser /
   coder / editor panes.
8. **Translation packs** for the UI, reviewed by native speakers.

## 5. Decisions needed from the owner
1. Is English free (we assume yes; it is an SA official language)? French,
   Portuguese and Arabic are widely spoken in Africa: free or Pro?
2. WANBOT API: being built in the WANBOT repo (authenticated API + key generation). ACHUZI connects once it lands.
3. WANNATION OS: is WANid (single login) already live, or do we build it?
4. Hosted fallback model: which provider, and what monthly budget?
5. Who reviews translations (Tshivenḓa first)?
