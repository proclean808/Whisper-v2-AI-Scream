# Whisper / Scream

Secure chat. Recursive evidence. MCP receipts.

| Lane | What it is |
| --- | --- |
| Whisper | Sealed envelope. Recursive hash chain. |
| Scream | Broadcast lane. Unsealed receipt. |
| MCP | Pinned tool receipts. Fail closed if unsigned. |

Seed thread **North Desk**: whisper → witness → SLSA attestation → `mcp.context.read` (depth 4).

Source lives under `src/lib/whisper` and `src/routes`.
