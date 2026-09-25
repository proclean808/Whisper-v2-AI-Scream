import type {
  AptmState,
  DenyReason,
  ExecutorId,
  Lease,
  LedgerEvent,
  Policy,
  SkillPin,
} from "./types";

const STORAGE_KEY = "turboflow.faceplate.v1";

export const DEFAULT_POLICY: Policy = {
  denyPaths: ["**/.env", "**/.env.*", "**/secrets/**", "**/*credential*"],
  mcpAllow: ["github", "sourcebot", "turbo-query"],
  requirePin: true,
  ttlHours: 4,
};

function nowIso() {
  return new Date().toISOString();
}

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}

function globMatch(path: string, pattern: string) {
  const rx = new RegExp(
    "^" +
      pattern
        .replace(/[.+^${}()|[\]\\]/g, "\\$&")
        .replace(/\*\*/g, ":::GLOBSTAR:::")
        .replace(/\*/g, "[^/]*")
        .replace(/:::GLOBSTAR:::/g, ".*") +
      "$",
  );
  return rx.test(path);
}

export function pathsOverlap(a: string[], b: string[]) {
  return a.some((p) => b.some((q) => p === q || p.startsWith(q.replace(/\*\*?$/, "")) || q.startsWith(p)));
}

export function deniedByPolicy(paths: string[], policy: Policy) {
  for (const path of paths) {
    for (const rule of policy.denyPaths) {
      if (globMatch(path, rule) || path.includes(".env") || path.includes("secret")) {
        return path;
      }
    }
  }
  return null;
}

export function seedState(): AptmState {
  const t0 = new Date(Date.now() - 1000 * 60 * 80).toISOString();
  const t1 = new Date(Date.now() - 1000 * 60 * 12).toISOString();
  const t2 = new Date(Date.now() - 1000 * 60 * 4).toISOString();
  const flagship: Lease = {
    id: "TF-1842",
    repo: "proclean808/turboflow-monorepo",
    ref: "84c81e7",
    branch: "attempt/TF-1842",
    worktree: "~/ws/WS-A431",
    paths: ["packages/billing/**"],
    executor: "claude",
    skills: [{ slug: "path-scope", version: "2.1.0" }],
    actor: { kind: "agent", id: "process.adapter.02", model: "claude-opus" },
    openedAt: t2,
    expiresAt: new Date(Date.now() + 1000 * 60 * 26).toISOString(),
    state: "open",
  };
  const open: Lease = {
    id: "lease_web1",
    repo: "proclean808/factory",
    ref: "a1c3e7",
    branch: "lease/lease_web1",
    worktree: "~/factory-leases/lease_web1",
    paths: ["apps/web/**", "packages/ui/**"],
    executor: "cursor",
    skills: [{ slug: "@openclaw/demo", version: "1.4.2" }],
    actor: { kind: "agent", id: "aptm-cursor", model: "composer-2.5" },
    openedAt: t1,
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 4).toISOString(),
    state: "open",
  };
  const done: Lease = {
    id: "lease_vault0",
    repo: "proclean808/factory",
    ref: "9f21aa",
    branch: "lease/lease_vault0",
    worktree: "~/factory-leases/lease_vault0",
    paths: ["apps/venture_vault/**"],
    executor: "manus",
    skills: [{ slug: "repo-hygiene", version: "0.3.0" }],
    actor: { kind: "agent", id: "aptm-manus" },
    openedAt: t0,
    expiresAt: t1,
    state: "merged",
    pr: 14,
  };
  const events: LedgerEvent[] = [
    {
      id: "evt_open_vault",
      ts: t0,
      leaseId: done.id,
      type: "lease.open",
      executor: "manus",
      paths: done.paths,
      skills: done.skills,
      actor: { kind: "agent", id: "aptm-manus", executor: "manus" },
    },
    {
      id: "evt_write_vault",
      ts: new Date(Date.now() - 1000 * 60 * 70).toISOString(),
      leaseId: done.id,
      type: "file.write",
      path: "apps/venture_vault/src/vault.ts",
      sha256: "9c1d…a4",
      actor: { kind: "agent", id: "aptm-manus", executor: "manus" },
    },
    {
      id: "evt_attest",
      ts: new Date(Date.now() - 1000 * 60 * 61).toISOString(),
      leaseId: done.id,
      type: "attest.issue",
      predicateType: "https://slsa.dev/provenance/v1",
      digest: "sha256:b7e1…",
    },
    {
      id: "evt_close_vault",
      ts: t1,
      leaseId: done.id,
      type: "lease.close",
      detail: "PR #14 merged",
    },
    {
      id: "evt_open_web",
      ts: t1,
      leaseId: open.id,
      type: "lease.open",
      executor: "cursor",
      paths: open.paths,
      skills: open.skills,
      actor: { kind: "agent", id: "aptm-cursor", executor: "cursor" },
    },
    {
      id: "evt_verify_start",
      ts: new Date(Date.now() - 1000 * 40).toISOString(),
      leaseId: "TF-1842",
      type: "cmd",
      detail: "verifier.started attempt=TF-1842",
      actor: { kind: "agent", id: "verifier.flagship", executor: "codex" },
    },
  ];
  return { leases: [flagship, open, done], events, policy: DEFAULT_POLICY };
}

export function loadState(): AptmState {
  if (typeof window === "undefined") return seedState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw) as AptmState;
    if (!Array.isArray(parsed?.leases) || parsed.leases.length === 0) return seedState();
    if (!parsed.leases.some((l) => l.id === "TF-1842")) {
      const seed = seedState();
      return {
        ...parsed,
        leases: [seed.leases[0], ...parsed.leases],
        events: [...(parsed.events ?? []), ...seed.events.filter((e) => e.leaseId === "TF-1842")],
        policy: parsed.policy ?? seed.policy,
      };
    }
    return parsed;
  } catch {
    return seedState();
  }
}

export function saveState(state: AptmState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export type OpenResult =
  | { ok: true; state: AptmState; lease: Lease }
  | { ok: false; state: AptmState; reason: DenyReason; detail: string };

export function openLease(
  state: AptmState,
  input: { paths: string[]; executor: ExecutorId; skills: SkillPin[] },
): OpenResult {
  const paths = input.paths.map((p) => p.trim()).filter(Boolean);
  if (!paths.length) {
    return deny(state, "denied_path", "Need at least one path to lease.");
  }
  if (input.skills.some((s) => !s.version || s.version === "latest" || s.version === "*")) {
    return deny(state, "unpinned_skill", "Skills must be pinned. latest is not allowed.");
  }
  const blocked = deniedByPolicy(paths, state.policy);
  if (blocked) {
    return deny(state, "denied_path", `Policy denies ${blocked}.`);
  }
  const clash = state.leases.find(
    (l) => l.state === "open" && pathsOverlap(l.paths, paths),
  );
  if (clash) {
    return deny(
      state,
      "path_overlap",
      `Paths overlap open lease ${clash.id} (${clash.executor} on ${clash.paths.join(", ")}). One writer.`,
    );
  }
  const id = uid("lease");
  const lease: Lease = {
    id,
    repo: "proclean808/factory",
    ref: Math.random().toString(16).slice(2, 8),
    branch: `lease/${id}`,
    worktree: `~/factory-leases/${id}`,
    paths,
    executor: input.executor,
    skills: input.skills.filter((s) => s.slug),
    actor: { kind: "agent", id: `aptm-${input.executor}` },
    openedAt: nowIso(),
    expiresAt: new Date(Date.now() + state.policy.ttlHours * 3600 * 1000).toISOString(),
    state: "open",
  };
  const event: LedgerEvent = {
    id: uid("evt"),
    ts: nowIso(),
    leaseId: id,
    type: "lease.open",
    executor: input.executor,
    paths,
    skills: lease.skills,
    actor: { kind: "agent", id: lease.actor.id, executor: input.executor },
  };
  const next = {
    ...state,
    leases: [lease, ...state.leases],
    events: [event, ...state.events],
  };
  return { ok: true, state: next, lease };
}

function deny(state: AptmState, reason: DenyReason, detail: string): OpenResult {
  const event: LedgerEvent = {
    id: uid("evt"),
    ts: nowIso(),
    leaseId: "none",
    type: "lease.deny",
    reason,
    detail,
  };
  return { ok: false, state: { ...state, events: [event, ...state.events] }, reason, detail };
}

export function recordWrite(state: AptmState, leaseId: string, path: string): AptmState {
  const lease = state.leases.find((l) => l.id === leaseId);
  if (!lease || lease.state !== "open") return state;
  const allowed = lease.paths.some((p) => path.startsWith(p.replace("/**", "").replace("**", "")));
  if (!allowed) {
    const event: LedgerEvent = {
      id: uid("evt"),
      ts: nowIso(),
      leaseId,
      type: "policy.violation",
      reason: "denied_path",
      detail: `Write outside lease: ${path}`,
      path,
    };
    return { ...state, events: [event, ...state.events] };
  }
  const event: LedgerEvent = {
    id: uid("evt"),
    ts: nowIso(),
    leaseId,
    type: "file.write",
    path,
    sha256: Math.random().toString(16).slice(2, 10),
    actor: { kind: "agent", id: lease.actor.id, executor: lease.executor },
  };
  return { ...state, events: [event, ...state.events] };
}

export function closeLease(state: AptmState, leaseId: string): AptmState {
  const pr = 20 + Math.floor(Math.random() * 40);
  return {
    ...state,
    leases: state.leases.map((l) =>
      l.id === leaseId ? { ...l, state: "pr" as const, pr } : l,
    ),
    events: [
      {
        id: uid("evt"),
        ts: nowIso(),
        leaseId,
        type: "lease.close",
        detail: `PR #${pr} opened. Trailers Aptm-Lease + Aptm-Executor required.`,
      },
      {
        id: uid("evt"),
        ts: nowIso(),
        leaseId,
        type: "attest.issue",
        predicateType: "https://slsa.dev/provenance/v1",
        digest: `sha256:${Math.random().toString(16).slice(2, 10)}`,
      },
      ...state.events,
    ],
  };
}

export function abortLease(state: AptmState, leaseId: string): AptmState {
  return {
    ...state,
    leases: state.leases.map((l) =>
      l.id === leaseId ? { ...l, state: "aborted" as const } : l,
    ),
    events: [
      { id: uid("evt"), ts: nowIso(), leaseId, type: "lease.abort" },
      ...state.events,
    ],
  };
}

export function resetState(): AptmState {
  const next = seedState();
  saveState(next);
  return next;
}
