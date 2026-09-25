#!/usr/bin/env bash
# Pack the APTM handoff. Run on a real machine after copying this folder out.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
OUT="${1:-$ROOT/../aptm-handoff.tgz}"
tar -czf "$OUT" -C "$(dirname "$ROOT")" "$(basename "$ROOT")" AUTOPILOT_TURBO_MONOREPO.md 2>/dev/null || tar -czf "$OUT" -C "$ROOT" .
echo "wrote $OUT"
echo "next: gh repo create proclean808/factory --private"
echo "then: npx create-turbo@latest factory --package-manager pnpm"
echo "copy policy.yml -> factory/.aptm/policy.yml"
