export const EXECUTORS = [
  "cursor",
  "codex",
  "claude",
  "manus",
  "openclaw",
  "hermes",
  "copilot",
] as const;

export type ExecutorId = (typeof EXECUTORS)[number];

export type LeaseState = "open" | "pr" | "merged" | "expired" | "aborted";

export type SkillPin = { slug: string; version: string };

export type Lease = {
  id: string;
  repo: string;
  ref: string;
  branch: string;
  worktree: string;
  paths: string[];
  executor: ExecutorId;
  skills: SkillPin[];
  actor: { kind: "human" | "agent"; id: string; model?: string };
  openedAt: string;
  expiresAt: string;
  state: LeaseState;
  pr?: number;
};

export type DenyReason =
  | "path_overlap"
  | "unpinned_skill"
  | "denied_path"
  | "mcp_not_allowed"
  | "lease_expired"
  | "missing_trailer";

export type LedgerEvent = {
  id: string;
  ts: string;
  leaseId: string;
  type:
    | "runtime.probe"
    | "lease.open"
    | "lease.deny"
    | "file.write"
    | "cmd"
    | "skill.use"
    | "mcp.call"
    | "lease.close"
    | "lease.abort"
    | "attest.issue"
    | "policy.violation";
  actor?: { kind: "human" | "agent"; id: string; executor?: string };
  paths?: string[];
  executor?: ExecutorId;
  skills?: SkillPin[];
  reason?: DenyReason;
  detail?: string;
  path?: string;
  sha256?: string;
  argv?: string[];
  exit?: number;
  predicateType?: string;
  digest?: string;
};

export type Policy = {
  denyPaths: string[];
  mcpAllow: string[];
  requirePin: true;
  ttlHours: number;
};

export type AptmState = {
  leases: Lease[];
  events: LedgerEvent[];
  policy: Policy;
};
