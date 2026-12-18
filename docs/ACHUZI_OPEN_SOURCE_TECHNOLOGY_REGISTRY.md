# ACHUZI#1 — Open-Source Technology Evaluation Registry

**Status:** Owner-approved candidates for audit/evaluation; not an installation manifest or final production dependency lock.  
**Prepared:** 18 December 2026.

This registry records the technology candidates selected for investigation. Verify the live repository, exact release, licence files, model-weight licence, dependencies, security posture, maintenance and commercial-use terms before adoption. A repository's licence does not automatically license model weights, datasets, voices, maps or third-party services.

## Evaluation matrix

| Area | Candidate | Intended role | Licence / rights note | Evaluation priority |
|---|---|---|---|---|
| Local model runtime | [Ollama](https://github.com/ollama/ollama) | Default local model serving and model management | Verify current project licence and each model's separate terms | P0 — first local-chat path |
| CPU inference | [llama.cpp](https://github.com/ggml-org/llama.cpp) | Quantised CPU/GPU inference and server | MIT; model weights separately licensed | P1 |
| Server inference | [vLLM](https://github.com/vllm-project/vllm) | Higher-throughput serving, batching and API endpoints | Apache-2.0; hardware/server oriented | P2 — future server |
| Stateful workflows | [LangGraph](https://github.com/langchain-ai/langgraph) | Durable workflow graphs, state, streaming and approvals | Verify current licence and optional hosted features | P1 |
| Agent memory | [Letta](https://github.com/letta-ai/letta) | Stateful agent memory concepts/backend evaluation | Verify current repository status and licence | P2 |
| Memory layer | [Mem0](https://github.com/mem0ai/mem0) | Memory extraction/retrieval component | Apache-2.0 core; verify hosted/pro features | P2 |
| RAG / pipelines | [Haystack](https://github.com/deepset-ai/haystack) | Retrieval, document pipelines and agent workflows | Apache-2.0 | P1 |
| Chat reference | [Open WebUI](https://github.com/open-webui/open-webui) | Self-hosted chat reference and local-model testing | Verify current licence and branding/embedding conditions | P2 |
| Coding agent | [OpenCode](https://github.com/anomalyco/opencode) | Primary coding-agent integration candidate | Verify current licence and provider-specific terms | P1 |
| Software engineering agent | [OpenHands](https://github.com/All-Hands-AI/OpenHands) | Advanced JARVIS coding workflows | MIT core; verify runtime and integrations | P2 |
| Browser automation | [Playwright](https://github.com/microsoft/playwright) | Browser navigation, testing and controlled web interaction | Apache-2.0 | P1 |
| Container runtime | [Podman](https://github.com/containers/podman) | Rootless/daemonless OCI runtime evaluation | Apache-2.0; do not replace existing Docker without evidence | P2 |
| Agent sandbox | [OpenSandbox](https://github.com/opensandbox-group/OpenSandbox) | Isolated agent code/browser/desktop environments | Verify exact project licence and isolation guarantees | P1 — security review |
| South African ASR | [Swivuriso Turbo](https://huggingface.co/digiphyte/swivuriso-turbo) | Speech recognition candidate for seven South African languages | MIT model card claim; verify model files and language quality | P1 |
| African ASR | [SunflowerASR 51](https://huggingface.co/Sunbird/SunflowerASR-51-african-languages) | Wider African-language ASR research | Gated model; accept terms and verify commercial rights | P2 |
| Nguni ASR | [Ukuzola](https://huggingface.co/StargateAfrica/Ukuzola-0.24B) | Zulu/Xhosa/Ndebele/Swati ASR research | Research/academic restrictions and separate commercial authorisation noted; do not commercialise without permission | P3 |
| Speech stack | [VibeVoice](https://github.com/microsoft/VibeVoice) | ASR/streaming/long-form speech evaluation | Check each model/component licence and supported languages | P2 |
| TTS | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | Lightweight TTS candidate | Verify voice, language, model and commercial terms | P2 |
| TTS | [Piper](https://github.com/OHF-Voice/piper1-gpl) | Local neural TTS | GPL-3.0 project; each voice model has separate terms | P2 |
| Map rendering | [MapLibre GL JS](https://github.com/maplibre/maplibre-gl-js) | Web map rendering | BSD-3-Clause; tiles/data have separate terms | P1 |
| Routing | [Valhalla](https://github.com/valhalla/valhalla) | OSM routing, matrix, isochrones and map matching | MIT; OSM data obligations still apply | P2 |
| Routing | [GraphHopper](https://github.com/graphhopper/graphhopper) | Routing, turn-by-turn and map matching | Apache-2.0 core; check commercial editions/services | P2 |
| Routing | [OSRM](https://github.com/Project-OSRM/osrm-backend) | High-performance OSM routing | BSD-style licence; OSM data obligations still apply | P2 |
| Quant research | [NautilusTrader](https://github.com/nautechsystems/nautilus_trader) | Multi-asset/multi-venue engine and backtesting | LGPL-3.0; legal review and linking/distribution obligations | P1 — Trading Assist |
| Quant research | [QuantConnect LEAN](https://github.com/QuantConnect/Lean) | Event-driven multi-market backtesting/live engine | Apache-2.0 | P1 — Trading Assist |
| Quant AI | [Microsoft Qlib](https://github.com/microsoft/qlib) | ML/quant research, alpha, risk and portfolio research | MIT | P1 — Trading Assist |
| Crypto trading | [Freqtrade](https://github.com/freqtrade/freqtrade) | Crypto-only strategy research and bot execution | GPL-3.0; evaluate distribution implications and exchange terms | P2 |
| Research workspace | [OpenQuant](https://github.com/AlexAlexBabarika/openQuant) | Self-hosted strategy research/backtesting workspace | Apache-2.0 claimed; documented engine limitations require review | P2 |
| Early trading OS | [QuantDinger](https://github.com/OpenByteInc/QuantDinger) | Agentic trading/research workspace candidate | Apache-2.0 claimed; early maturity, security and broker claims unverified | P3 |

## Priority key

- **P0:** required for the immediate repository audit and first real local-chat milestone.
- **P1:** high-value architecture candidates to evaluate during the foundation audit.
- **P2:** later candidate; do not introduce before a demonstrated need.
- **P3:** experimental, restricted or immature; no production adoption without additional evidence.

## Hardware and deployment fit

The known development laptop is an Intel Core 7 150U, 16 GB RAM and integrated graphics, with WSL/Docker resource limits. This favours small quantised local models, one inference workload at a time, and measured CPU/RAM benchmarking. Do not assume vLLM, large models, multi-agent parallelism, local map tile serving or large quant pipelines will run acceptably on this machine. Benchmark cold start, time-to-first-token, tokens/second, peak RAM, context length and concurrent workload before choosing a default model.

Use vLLM as a future server option rather than a laptop default. Local model weights must be checked individually for commercial use, redistribution, attribution, acceptable-use and geographic restrictions.

## African language coverage and voice validation

Swivuriso Turbo is a candidate for ASR in isiZulu, isiXhosa, Sesotho, Setswana, Xitsonga, isiNdebele and Tshivenda. This is a candidate coverage claim, not a guarantee of acceptable accuracy across accents, dialects, noise, code-switching or domains. It is ASR, not TTS.

SunflowerASR 51 is gated and requires review of access and commercial terms. Ukuzola's listed research/academic limitations mean it is not approved for commercial use absent the required authorisation. For every language, test ASR, TTS, text input/output, translation, code-switching, names and domain vocabulary separately with native speakers.

Global language entitlement remains: all African languages and Arabic are free; French, Portuguese and other non-African/world languages are Pro/Elite. This entitlement policy does not imply universal technical readiness.

## Trading Assist evaluation and safety gates

Trading Assist is Pro/Elite. Both tiers receive a multilingual experience for supported languages; feature depth and quotas may vary. Before connecting any broker or exchange, inspect data provenance, market-data rights, adapter implementation, order lifecycle, reconciliation, idempotency, paper mode, slippage/fees, risk limits, secrets handling, auditability, kill switch and regulatory implications.

Mandatory lifecycle: **Research → Backtest → Robustness checks → Paper trading → Risk approval → Optional live execution.** Live execution remains disabled by default. AI-generated signals are not guaranteed returns.

## Navigation and map-data obligations

MapLibre is a renderer, not a map-data or tile-hosting entitlement. OpenStreetMap data is ODbL and requires appropriate attribution and compliance with share-alike database obligations. Public OSM tile servers are not unlimited free commercial hosting. Select a lawful tile/data strategy before release.

## Security and sandbox criteria

Do not treat a normal app container as a complete security boundary for untrusted agent code. Evaluate sandbox isolation, non-root execution, filesystem mounts, network egress, CPU/memory/process quotas, credential injection, ephemeral workspaces, logging, cancellation, timeouts and escape testing. Sensitive tools require scoped authorisation and user approval.

## Adoption decision record

No candidate in this registry is declared installed or integrated by this document. Final adoption requires:
1. Existing repository/runtime audit and gap analysis.
2. Exact version and licence review, including model/voice/data assets.
3. Maintenance, vulnerability and dependency review.
4. Hardware/performance benchmark.
5. Integration proof-of-concept behind a stable adapter.
6. Functional, security, privacy and accessibility tests.
7. Owner approval before production integration.
