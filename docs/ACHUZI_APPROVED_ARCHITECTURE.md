# ACHUZI#1 — Approved Product & Architecture Baseline

**Status:** Owner-approved strategic baseline; planning and architecture only.  
**Approval recorded:** 18 December 2026.  
**Implementation status:** This document does not claim that proposed capabilities are implemented, tested, deployed, or production-ready.

## 1. Strategic direction

ACHUZI#1 is a personal AI Operating System, not a collection of disconnected AI tools. Build one capability architecture with independently replaceable specialist engines and stable internal interfaces.

The architecture has seven shared foundations:

1. One model router.
2. One identity and permission system.
3. One memory architecture.
4. One knowledge architecture.
5. One language and voice interface.
6. One authenticated WANBOT execution boundary.
7. Multiple replaceable specialist engines.

This allows ACHUZI to improve without becoming dependent on one model provider, framework, vendor, or open-source project.

## 2. Product boundaries

### ACHUZI#1 — personal intelligence and experience

Owns the user-facing PWA/app, assistant profile, conversations, model routing, personal memory, preferences, language/accessibility, knowledge retrieval, consent, approvals, and workflow interface. ACHUZI must remain useful for ordinary chat and personal memory when WANBOT is unavailable.

### WANBOT — execution engine

Owns specialist agents, HENRY-BUILD, skills, MCP tools, sandboxed jobs, long-running execution, checkpoints, logs, and execution receipts. ACHUZI is an authenticated client and personal-intelligence layer. WANBOT remains independently operable. Existing WANBOT subscription entitlements must be enforced; ACHUZI must not bypass them.

### WANNATION OS — ecosystem

Owns the wider WANNATION product and commercial ecosystem, including WANid, WANads, WANpay, WANstore and other WAN products. Reuse verified services rather than creating duplicate identity, payments, or advertising authorities.

## 3. Proposed technology architecture

### Experience layer

- Next.js PWA as the current application foundation.
- Capacitor as the mobile packaging candidate.
- Tauri as the desktop packaging candidate.
- Text, chat, voice, maps/navigation, and accessibility as shared product capabilities.
- Preserve WANNATION brand assets and existing approved identity. No unauthorised logo or brand redesign.

### Intelligence core

- **Model Router:** local Ollama as the default provider; evaluate llama.cpp for CPU-friendly inference and vLLM for future higher-throughput server deployments. Hosted providers are optional, opt-in, visible, and subject to user spending limits. No silent hosted fallback.
- **Memory / Second Brain:** ACHUZI owns memory contracts, user controls, provenance, export and deletion. Evaluate Letta and Mem0 as replaceable components; do not surrender the canonical memory model to a vendor.
- **Knowledge:** ACHUZI owns knowledge provenance and retrieval contracts. Evaluate Haystack for retrieval and AI pipelines and connect the African Knowledge Intelligence corpus under community-governed rules.
- **Orchestration:** evaluate LangGraph for stateful workflows and approvals. Keep ordinary chat independent of orchestration frameworks.
- **Speech:** use replaceable ASR/TTS adapters. Swivuriso Turbo is a South African ASR candidate for evaluation; its listed language coverage is not proof of production quality or TTS coverage.
- **Navigation:** evaluate MapLibre for rendering and Valhalla, GraphHopper or OSRM for routing. Respect OpenStreetMap attribution, ODbL obligations and tile-service terms.

### WANBOT execution layer

- JARVIS Mode for approved advanced, multi-agent research and execution workflows.
- OpenCode as the primary coding-agent integration candidate, consistent with the existing user workflow.
- OpenHands as an advanced software-engineering candidate.
- Playwright for controlled browser automation, testing and navigation.
- Haystack for research/retrieval pipelines and LangGraph for durable agent workflows where justified.
- Container/sandbox isolation must be designed separately from ordinary application containers. Use least privilege, resource limits, restricted networking, temporary credentials, mount controls, audit logs and explicit approval gates.

## 4. African Knowledge Intelligence

African Indigenous Knowledge Systems are a continental pillar, not a Venda-only feature. Include knowledge from Southern, Eastern, Western, Central and Northern Africa and island communities, with Venda knowledge represented accurately as one important tradition among many.

Potential domains include agriculture, medicine and ethnobotany, astronomy, history, languages and oral literature, philosophy, engineering and architecture, ecology, education, governance, arts and economics.

Requirements:
- Record source, community, language, contributor, date, provenance and confidence where available.
- Distinguish oral accounts, community testimony, peer-reviewed evidence, scholarly interpretation, hypotheses and AI-generated synthesis.
- Never invent traditions or collapse distinct communities into a single generic African identity.
- Respect consent, customary rights, sacred/restricted knowledge, attribution, withdrawal and fair benefit-sharing.
- Do not treat public availability as automatic permission for unrestricted commercial reuse.

## 5. Education Intelligence — ACHUZI Academy

South African Grade 10, 11 and 12 CAPS/NSC education is a core education pillar, with STEM as a major focus.

- Build against current official DBE CAPS documents, Annual Teaching Plans, examination guidelines and assessment materials.
- Version every curriculum source by academic year, subject, grade, publication/revision date and verification status.
- Offer tutoring, step-by-step explanations, practice, revision, mock assessments, feedback, progress tracking and personalised study plans.
- Cover relevant languages, mathematics, mathematical literacy, physical and life sciences, technology, computing and other official subjects, verifying actual curriculum and school offering rather than assuming universal availability.
- STEM should include mathematics, physics, chemistry, biology, environmental science, astronomy, programming, AI, cybersecurity, robotics, electronics, networking and engineering foundations.
- Connect IKS with school science where relevant, while clearly distinguishing knowledge traditions and scientific evidence.
- International curricula (including Cambridge, IB, British and US pathways) are Pro/Elite candidates, subject to verified sources and curriculum rights. Do not claim accreditation unless obtained.
- Apply age-appropriate safeguards, academic integrity guidance and stronger protections for minors.

## 6. Language and voice policy

Commercial entitlement policy:
- All African languages are free.
- Arabic is free.
- French, Portuguese and other non-African/world languages are Pro/Elite.

Separate interface translation, conversation, ASR, TTS, translation, domain knowledge and evaluation. A language being included in the free entitlement policy does not mean every speech or text model already supports it adequately. Validate with native speakers and publish capability/quality status per language.

Accessibility is foundational: screen readers, voice, contrast, text scaling, easy-read, keyboard access, and Braille/SASL where supported and validated.

## 7. Trading Assist — Pro and Elite

Trading Assist is a specialist Pro/Elite capability. Both tiers should support the full multilingual experience across supported languages; depth, research quotas and advanced agentic features may differ by tier. This does not override the global language entitlement policy above.

Technology candidates:
- NautilusTrader for multi-asset/multi-venue trading infrastructure (LGPL-3.0; legal review required).
- QuantConnect LEAN for event-driven research/backtesting/live architecture (Apache-2.0).
- Microsoft Qlib for AI-oriented quantitative research (MIT).
- Freqtrade for crypto-specific strategy research and trading (GPL-3.0; crypto scope only).
- OpenQuant as a research-workspace candidate, not a proven full live-execution platform.
- QuantDinger as an early-stage candidate requiring source, maturity, security and broker-adapter diligence.

Research and risk lifecycle:

**Research → Backtest → Robustness checks → Paper trading → Risk approval → Optional live execution**

Live trading is disabled by default and requires explicit broker permissions, user-set limits, audit logs, monitoring and an emergency kill switch. Include fees, slippage, liquidity, market-data quality, look-ahead bias, survivorship bias, overfitting and out-of-sample validation. Never present AI signals or backtests as guaranteed returns. Real-time market data and broker access may incur third-party costs and legal obligations.

## 8. Advertising and monetisation

WANads is the advertising authority; ACHUZI is an advertising-enabled client. A dedicated **Campaign Experience Engine** handles campaign eligibility, contextual matching, page themes, rendering, frequency limits, user controls and measurement.

- **Free:** advertising is included.
- **Pro and Elite:** may include contextual campaigns and UI-personalised advertising experiences. These are optional/configurable rather than compulsory merely because a user subscribes.
- Campaigns may become the temporary visual theme of a relevant page when contextually appropriate, e.g. education, creator tools, business or navigation.
- Sponsored content must be clearly labelled and must not impersonate ACHUZI's own recommendations.
- Advertisers must not influence model outputs, research conclusions, model selection or assistant answers.
- Never disclose Second Brain memories, private conversations, documents or sensitive personal context to advertisers.
- Use contextual relevance by default; personalisation requires transparent controls and appropriate consent.
- Enforce frequency caps, dismiss/hide controls, accessibility and WANNATION brand guardrails.
- Campaign themes cannot obscure navigation, security, safety, consent or core functionality.
- Track impressions and interactions with privacy-preserving measurement and documented retention.

## 9. Identity, permissions and execution safety

Audit WANid before building another identity service. If no verified production implementation exists, build WANid as the canonical WANNATION identity service. A UI placeholder or mock login is not production identity. Verify authentication, session lifecycle, recovery, token validation, API contracts, production configuration and integrations.

Use a unified permission and consent model with least privilege, scoped tokens, expiry/revocation, audit events and explicit approval for sensitive actions.

No file writes, shell commands, payments, message sending, publishing, deletion, production deployment or security-policy changes without the required exact user approval or a separately approved narrow policy.

## 10. Personal memory and advanced intelligence

Second Brain may index user-approved conversations, notes, documents, project context, transcripts and workflow history. Provide provenance, retrieval controls, export, deletion and consent. Distinguish personal memory from general knowledge, external sources and AI inference.

ACHUZI's improvement architecture has five layers:
1. Personalisation.
2. Approved knowledge acquisition.
3. Continuous evaluation.
4. Approved capability expansion.
5. Advanced planning, research and agent collaboration.

Improvement lifecycle: identify limitation → gather authorised evidence → propose change → isolated test → evaluate → report → obtain approval → controlled deployment → monitor and rollback. No uncontrolled self-modification, policy/permission changes, or training on private user data without explicit consent.

## 11. Build sequence and immediate priority

The immediate work remains:
1. Phase 0: audit the existing ACHUZI repository and current runtime. No modifications during the audit.
2. Model Router and real local Ollama chat.
3. Assistant Profile.
4. Second Brain.
5. Audit WANid; build only if production identity is not verified.
6. Authenticated WANBOT pairing, scoped API, approvals, logs, receipts and sandbox.
7. Workflows/Night Shift.
8. Specialist engines, including Academy, African Knowledge Intelligence, Trading Assist, Life Hacks, Motion Studio, Store Builder and other approved capabilities.
9. Device expansion: Capacitor Android/iOS and Tauri desktop.

AKI, Academy, Trading Assist and advertising must be represented in the audit gap analysis from the beginning, without displacing the first local-chat milestone.

## 12. Approval boundaries

Owner approval covers this strategic architecture, product directions and evaluation candidates. It does **not** mean every listed project is installed, every integration is selected for production, every licence is cleared, or every feature is implemented. Evaluate each dependency for maintenance, security, licence compatibility, commercial restrictions, model/voice data rights, hardware fit and replacement cost before adoption.

No software installation, service connection, live trading enablement, deployment or repository implementation is authorised merely by this architecture approval. The repository audit comes first.
