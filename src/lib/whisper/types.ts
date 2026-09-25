export type Channel = "whisper" | "scream" | "mcp";

export type EvidenceNode = {
  id: string;
  parentId: string | null;
  kind: "hash" | "witness" | "attestation" | "receipt" | "mcp";
  label: string;
  digest: string;
  at: string;
  sealed: boolean;
};

export type ChatMessage = {
  id: string;
  threadId: string;
  channel: Channel;
  author: string;
  body: string;
  at: string;
  evidenceIds: string[];
  mcp?: { tool: string; status: "ok" | "denied"; latencyMs: number };
};

export type Thread = {
  id: string;
  title: string;
  desk: string;
  sealed: boolean;
  unread: number;
};

export type WhisperState = {
  threads: Thread[];
  messages: ChatMessage[];
  evidence: EvidenceNode[];
  selectedId: string;
};
