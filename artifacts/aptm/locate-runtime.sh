#!/bin/bash
# APTM runtime probe.
# Codex boxes export CODEX_PRIMARY_RUNTIME_ROOT / CODEX_PRIMARY_RUNTIME_PYTHON.
# This Grok sandbox does not. We record both, discover tools, write evidence JSON.
set -euo pipefail

OUT="${1:-/workspace/artifacts/aptm/runtime-evidence.json}"
HOST="$(hostname 2>/dev/null || echo unknown)"
TS="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"
WS="${WORKSPACE_DIR:-$(pwd)}"
ROOT="${CODEX_PRIMARY_RUNTIME_ROOT:-}"
PYBIN="${CODEX_PRIMARY_RUNTIME_PYTHON:-}"

tool_path() {
  command -v "$1" 2>/dev/null || true
}

tool_ver() {
  local bin="$1"
  [[ -n "$bin" && -x "$bin" ]] || { echo ""; return; }
  "$bin" --version 2>/dev/null | head -n 1 || "$bin" -V 2>/dev/null | head -n 1 || true
}

NOTES=()
if [[ -z "$ROOT" ]]; then
  NOTES+=("CODEX_PRIMARY_RUNTIME_ROOT unset — not a Codex runtime; using PATH + WORKSPACE_DIR")
fi
if [[ -z "$PYBIN" ]]; then
  PYBIN="$(tool_path python3)"
  NOTES+=("CODEX_PRIMARY_RUNTIME_PYTHON unset — using $(printf %s "$PYBIN")")
fi

DISCOVERED=()
if [[ -n "$ROOT" && -d "$ROOT" ]]; then
  while IFS= read -r p; do
    DISCOVERED+=("$p")
  done < <(find "$ROOT" -maxdepth 4 \( -name 'mark_artifact*' -o -name 'python*' -o -name 'node' \) -type f 2>/dev/null | head -n 40)
else
  NOTES+=("No CODEX_PRIMARY_RUNTIME_ROOT directory to search for mark_artifact")
fi

GIT="$(tool_path git)"
NODE="$(tool_path node)"
PNPM="$(tool_path pnpm)"
GH="$(tool_path gh)"
JQ="$(tool_path jq)"
BASHB="$(tool_path bash)"
TURBO="$(tool_path turbo)"

mkdir -p "$(dirname "$OUT")"

# JSON via Python so we don't hand-roll escaping
export APTM_TS="$TS" APTM_HOST="$HOST" APTM_WS="$WS" APTM_ROOT="$ROOT" APTM_PY="$PYBIN"
export APTM_GIT="$GIT" APTM_NODE="$NODE" APTM_PNPM="$PNPM" APTM_GH="$GH" APTM_JQ="$JQ" APTM_BASH="$BASHB" APTM_TURBO="$TURBO" APTM_OUT="$OUT"
python3 - <<'PY'
import json, os, subprocess, pathlib

def ver(path):
    if not path or not os.path.isfile(path) and not (path and os.access(path, os.X_OK)):
        if not path:
            return None
    if not path:
        return None
    try:
        r = subprocess.run([path, "--version"], capture_output=True, text=True, timeout=3)
        line = (r.stdout or r.stderr).strip().splitlines()
        return line[0] if line else None
    except Exception:
        try:
            r = subprocess.run([path, "-V"], capture_output=True, text=True, timeout=3)
            line = (r.stdout or r.stderr).strip().splitlines()
            return line[0] if line else None
        except Exception:
            return None

def tool(name, path):
    return {"path": path or None, "version": ver(path) if path else None}

notes = []
root = os.environ.get("APTM_ROOT") or None
if not root:
    notes.append("CODEX_PRIMARY_RUNTIME_ROOT unset — not a Codex runtime; using PATH + WORKSPACE_DIR")
py = os.environ.get("APTM_PY") or None
if not os.environ.get("CODEX_PRIMARY_RUNTIME_PYTHON"):
    notes.append(f"CODEX_PRIMARY_RUNTIME_PYTHON unset — using {py}")
if not root:
    notes.append("No CODEX_PRIMARY_RUNTIME_ROOT directory to search for mark_artifact")

envelope = {
    "schema": "aptm.evidence.v1",
    "generatedAt": os.environ["APTM_TS"],
    "host": os.environ["APTM_HOST"],
    "runtime": {
        "ok": True,
        "discoveredAt": os.environ["APTM_TS"],
        "codexPrimaryRuntimeRoot": root,
        "codexPrimaryRuntimePython": py,
        "workspace": os.environ["APTM_WS"],
        "sandbox": "grok-app-builder",
        "tools": {
            "python3": tool("python3", py),
            "git": tool("git", os.environ.get("APTM_GIT")),
            "node": tool("node", os.environ.get("APTM_NODE")),
            "pnpm": tool("pnpm", os.environ.get("APTM_PNPM")),
            "gh": tool("gh", os.environ.get("APTM_GH")),
            "jq": tool("jq", os.environ.get("APTM_JQ")),
            "bash": tool("bash", os.environ.get("APTM_BASH")),
            "turbo": tool("turbo", os.environ.get("APTM_TURBO")),
        },
        "notes": notes,
    },
    "events": [
        {
            "id": "evt_runtime_probe",
            "ts": os.environ["APTM_TS"],
            "leaseId": "none",
            "type": "runtime.probe",
            "actor": {"kind": "agent", "id": "aptm-locator", "executor": "codex"},
        }
    ],
}

out = pathlib.Path(os.environ["APTM_OUT"])
out.write_text(json.dumps(envelope, indent=2) + "\n")
print(f"wrote {out}")
print(json.dumps(envelope["runtime"]["tools"], indent=2))
PY
