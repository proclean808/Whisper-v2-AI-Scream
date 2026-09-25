# TurboPro canonical handoff (this box)

| File | Version | Role |
|---|---|---|
| `TurboPro-MonoRepo-Build-Handoff.json` | **0.1.2** | Machine source of truth |
| `TurboPro-MonoRepo-Build-Handoff.docx` | 0.1.0 narrative | Research writeup (untouched) |
| `TurboPro-MonoRepo-Build-Handoff.v0.1.0.json` | 0.1.0 | Frozen original |

ChatGPT Work died mid-patch (`recordSchema`, vLLM fingerprint). Finished here.

**0.1.2:** servingFingerprint required on evidence; vLLM config schema; recordSchema aliases (docs only) + defaults; adapter `priorityRank`; 90-day plan renamed M1–M5; ADR-017/018.

**vLLM is not** an agent, model, workflow engine, verifier, or authority.

Doctrine unchanged: GO_FOR_VERTICAL_SLICE.
