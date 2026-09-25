import type { Channel, ChatMessage, EvidenceNode, Thread, WhisperState } from "./types";

const KEY = "whisper-scream.v1";

function iso(minsAgo: number) {
  return new Date(Date.now() - minsAgo * 60_000).toISOString();
}

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}`;
}

export function seedState(): WhisperState {
  const threads: Thread[] = [
    { id: "th_north", title: "North Desk", desk: "sealed drop", sealed: true, unread: 0 },
    { id: "th_open", title: "Open Channel", desk: "scream lane", sealed: false, unread: 1 },
    { id: "th_mcp", title: "MCP Rail", desk: "tool receipts", sealed: true, unread: 0 },
  ];

  const evidence: EvidenceNode[] = [
    {
      id: "ev_root",
      parentId: null,
      kind: "hash",
      label: "Message envelope",
      digest: "sha256:7c1e…a91",
      at: iso(54),
      sealed: true,
    },
    {
      id: "ev_wit",
      parentId: "ev_root",
      kind: "witness",
      label: "Two-person witness",
      digest: "sha256:b40a…11d",
      at: iso(53),
      sealed: true,
    },
    {
      id: "ev_att",
      parentId: "ev_wit",
      kind: "attestation",
      label: "SLSA provenance v1",
      digest: "sha256:e19f…c02",
      at: iso(52),
      sealed: true,
    },
    {
      id: "ev_mcp",
      parentId: "ev_att",
      kind: "mcp",
      label: "mcp.context.read",
      digest: "sha256:91aa…e7b",
      at: iso(51),
      sealed: true,
    },
    {
      id: "ev_scream",
      parentId: null,
      kind: "receipt",
      label: "Broadcast receipt",
      digest: "sha256:44d0…90c",
      at: iso(9),
      sealed: false,
    },
  ];

  const messages: ChatMessage[] = [
    {
      id: "m1",
      threadId: "th_north",
      channel: "whisper",
      author: "desk.alpha",
      body: "Drop is live. Whisper only what matters. Envelope sealed on the north desk.",
      at: iso(54),
      evidenceIds: ["ev_root"],
    },
    {
      id: "m2",
      threadId: "th_north",
      channel: "whisper",
      author: "you",
      body: "Witnessed. Nested attestation is attached. Do not scream this lane.",
      at: iso(52),
      evidenceIds: ["ev_wit", "ev_att"],
    },
    {
      id: "m3",
      threadId: "th_north",
      channel: "mcp",
      author: "mcp.rail",
      body: "context.read → 14 objects in scope. Recursive evidence depth 4. Fail-closed on unsigned tools.",
      at: iso(51),
      evidenceIds: ["ev_mcp"],
      mcp: { tool: "mcp.context.read", status: "ok", latencyMs: 41 },
    },
    {
      id: "m4",
      threadId: "th_open",
      channel: "scream",
      author: "desk.bravo",
      body: "SCREAM: path overlap on packages/billing. One writer. Grant denied.",
      at: iso(9),
      evidenceIds: ["ev_scream"],
    },
    {
      id: "m5",
      threadId: "th_mcp",
      channel: "mcp",
      author: "mcp.rail",
      body: "tools/list — evidence.seal, ledger.append, context.read. Skills must be pinned.",
      at: iso(20),
      evidenceIds: [],
      mcp: { tool: "mcp.tools.list", status: "ok", latencyMs: 12 },
    },
  ];

  return { threads, messages, evidence, selectedId: "th_north" };
}

export function loadState(): WhisperState {
  if (typeof window === "undefined") return seedState();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw) as WhisperState;
    if (!parsed?.threads?.length) return seedState();
    return parsed;
  } catch {
    return seedState();
  }
}

export function saveState(state: WhisperState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function resetState(): WhisperState {
  const next = seedState();
  saveState(next);
  return next;
}

export function sendMessage(
  state: WhisperState,
  input: { channel: Channel; body: string },
): WhisperState {
  const body = input.body.trim();
  if (!body) return state;
  const at = new Date().toISOString();
  const evId = uid("ev");
  const evidence: EvidenceNode = {
    id: evId,
    parentId: null,
    kind: input.channel === "mcp" ? "mcp" : input.channel === "scream" ? "receipt" : "hash",
    label:
      input.channel === "mcp"
        ? "MCP receipt"
        : input.channel === "scream"
          ? "Scream receipt"
          : "Whisper envelope",
    digest: `sha256:${Math.random().toString(16).slice(2, 6)}…${Math.random().toString(16).slice(2, 5)}`,
    at,
    sealed: input.channel !== "scream",
  };
  const msg: ChatMessage = {
    id: uid("m"),
    threadId: state.selectedId,
    channel: input.channel,
    author: "you",
    body,
    at,
    evidenceIds: [evId],
    mcp:
      input.channel === "mcp"
        ? { tool: "mcp.evidence.seal", status: "ok", latencyMs: 18 + Math.floor(Math.random() * 40) }
        : undefined,
  };
  return {
    ...state,
    messages: [...state.messages, msg],
    evidence: [...state.evidence, evidence],
    threads: state.threads.map((t) => (t.id === state.selectedId ? { ...t, unread: 0 } : t)),
  };
}

export function childrenOf(nodes: EvidenceNode[], parentId: string | null): EvidenceNode[] {
  return nodes.filter((n) => n.parentId === parentId);
}
