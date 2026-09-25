# AutoPilot Turbo MonoRepo

**Working name:** AutoPilot Turbo MonoRepo (APTM)  
**One-liner:** A cross-vendor **control and evidence plane** that makes agent worktrees, a Turbo/Nx task graph, skill registries, code search, and SLSA provenance operate as **one governed factory**.  
**Status:** Market confirmed. Product does not exist as a single system. This is the implementation-grade handoff.  
**Date:** 2026-09-13  
**Owner repo target:** `proclean808` (GitHub already connected)  
**Non-goal:** Do not run this inside the Grok App Builder sandbox. Wrong runtime (no Docker, idle prune, empty `/workspace` on restore).

---

## 0. Verdict

The slices exist. The factory does not.

| Slice | Who already owns it |
|---|---|
| Parallel git worktrees for Claude/Codex/Cursor | [Conductor](https://www.conductor.build) ($22M Series A, Mac only) |
| Meta-harness over Claude/Codex/Pi | Databricks [Omnigent](https://www.techtimes.com/articles/318419/20260615/ai-agent-orchestration-gets-a-control-plane-databricks-open-sources-omnigent.htm) (Jun 2026) |
| Issue tracker → agent daemon | OpenAI [Symphony](https://openai.com/index/open-source-codex-orchestration-symphony/) (Apr 2026) |
| Cloud multi-harness pane | Warp [Oz](https://www.warp.dev/blog/multi-harness-cloud-agent-orchestration) |
| Long-running autonomous crews | AWS [Kiro Crew](https://www.infoworld.com/article/4204961/awss-kiro-crew-aims-to-turn-ai-coding-agents-into-autonomous-engineering-teams.html) |
| Jira-governed agent loops | [Atlassian](https://www.atlassian.com/blog/jira/governed-agent-loops) (private EA, Sep 2026) |
| JS/TS task graph | [Turborepo](https://github.com/vercel/turborepo) / [Nx](https://github.com/nrwl/nx) |
| Skill registry | [ClawHub](https://github.com/openclaw/clawhub) + [agentskills.io](https://agentskills.io) |
| Self-hosted code search | [Sourcebot](https://github.com/sourcebot-dev/sourcebot) |
| Build provenance | [SLSA](https://slsa.dev) + [GitHub artifact attestations](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations) |
| Local desktop agent | [Hermes](https://github.com/NousResearch/hermes-agent) / [OpenClaw](https://github.com/openclaw/openclaw) |
| Founder agent (hosted) | [Manus](https://manus.im) — **no Grok connector** |

**Defendable wedge:** the layer that **leases a worktree**, **pins the skill set**, **runs Turbo/Nx only on the leased graph**, **records who (human vs which agent/model) wrote which lines**, and **emits SLSA provenance** before merge. Nobody ships that as one product today.

---

## 1. Collision check

### 1.1 Exact name

| Query | Result |
|---|---|
| `"AutoPilot Turbo MonoRepo"` as a product | **No hit.** Safe as an internal working title. |
| `AutoPilot` GitHub | Collides with PX4-Autopilot, IBM Autopilot, [fjrdomingues/autopilot](https://github.com/fjrdomingues/autopilot) (2023 GPT code agent, 611★), septag GUI, pranftw optimizer, trading Autopilots. **Do not ship public as AutoPilot.** |
| `Turbo` | [Vercel Turborepo](https://github.com/vercel/turborepo) owns this word in JS. Tagline: *“the build system for coding agents.”* Use Turbo as a **dependency**, not a brand. |
| `MonoRepo` | Generic. Dead as a brand. |

**Public name recommendation (do not ship under APTM):** pick a new mark. Internal code name can stay APTM. Candidates that describe the gap, not the slices: **Airlock**, **Lease**, **Factory Ledger**, **OneWriter**. Legal/trademark search is out of scope here; run it before a domain buy.

### 1.2 Category collision (the real risk)

The orchestrator category exploded in 2026. Comparative sources: [OpenAlternative 13-tool roundup](https://openalternative.co/blog/best-ai-coding-agent-orchestrators) (updated 2026-09-11), [jackkora market map](https://jackkora.com/p/mapping-the-ai-coding-orchestrator), [Ry Walker](https://rywalker.com/research/cloud-coding-agent-platforms), [agentsroom](https://agentsroom.dev/blog/best-multi-agent-coding-tools).

Closest products:

| Product | Isolation | Agents | Evidence / provenance | Monorepo task graph | Skill registry | Code search |
|---|---|---|---|---|---|---|
| Conductor | git worktree | Claude, Codex, Cursor, OpenCode | diffs only | sparse-checkout | no | no |
| Warp Oz | cloud | Claude, Codex, Warp | audit logs, cross-harness memory | no | no | no |
| Omnigent / Polly | worktrees | Claude, Codex, Pi | cross-vendor review | no | no | no |
| Symphony | per-issue workspace | Codex | Linear as source of truth | no | no | no |
| Cursor Cloud Agents | cloud VM | Cursor stack | PR | no | Agent Skills | Cursor index |
| Factory Droids | Droid Computers | own agent | enterprise | no | Custom Droids | no |
| Devin Desktop | mixed | Cognition + ACP guests | ACU billing | no | no | no |
| Atlassian loops | Jira | Rovo + coding agent | Standards + AI Review | Teamwork Graph | no | Code Context |
| Tembo | cloud | BYOA CLIs | events/cron | multi-repo | no | no |
| OpenHands | Docker sandbox | own + LiteLLM | MIT, self-host | no | no | no |
| Kiro Crew | persistent workspace | AWS | long-running | DevFleets worktrees | no | no |
| **APTM (this)** | leased worktree + airlock | **BYOA** (Cursor, Codex, Claude, Manus, OpenClaw, Hermes) | **SLSA + agent authorship** | **Turbo or Nx** | **ClawHub / agentskills** | **Sourcebot** |

Collision is **category**, not name. Differentiation is the **ledger**: every write is leased, attested, and attributable.

### 1.3 Trademark / domain hygiene (minimum)

- Do not use Vercel, Turbo, Nx, Conductor, Manus, ClawHub, OpenClaw, SLSA logos in the product mark.
- Do not imply GitHub Attestations or Sigstore affiliation.
- Forks already on `proclean808` (turborepo, nx, clawhub, openclaw, sourcebot, slsa, agentskills, A2A, MCP spec, hermes-agent, cli, strapi, bit) are **upstream copies**, not the product.

---

## 2. Category map

```
                         ┌─────────────────────────────────────┐
                         │     CONTROL + EVIDENCE PLANE        │
                         │     (this product — APTM)           │
                         │  lease · policy · ledger · attest   │
                         └──────────────┬──────────────────────┘
          ┌─────────────┬───────────────┼──────────────┬──────────────┐
          ▼             ▼               ▼              ▼              ▼
     ISOLATION      TASK GRAPH      SKILLS         SEARCH         PROVENANCE
     Conductor      Turborepo       ClawHub        Sourcebot      SLSA / gh
     worktrees      Nx              agentskills.io Sourcegraph    attestations
     git worktree   Bit             OpenClaw       Cursor index   Sigstore
     Docker/Kiro    moon            Hermes skills  Zoekt          Safeguard.sh
          │             │               │              │              │
          └─────────────┴───────────────┴──────────────┴──────────────┘
                                      │
                          EXECUTORS (do not own)
                          Cursor · Codex · Claude Code
                          Manus · OpenClaw · Hermes
                          Copilot coding agent
```

### 2.1 Layer definitions

1. **Executors** — write code. Swap them. Never bake one in.
2. **Isolation** — one writer per checkout. Git worktree is the default; container optional for untrusted skills.
3. **Task graph** — Turbo/Nx knows what *can* build after a change. APTM asks the graph before an agent runs `build`/`test`.
4. **Skills** — `SKILL.md` packs ([spec](https://agentskills.io)). ClawHub is npm for them. Pin versions; do not `latest` in prod leases.
5. **Search** — Sourcebot (self-host, fair-source) indexes the factory repo + the 51 existing `proclean808` repos without stuffing them all into one agent context. Sourcegraph for later if 400k+ LoC pain shows up ([Sourcegraph: agents fail ~400k LoC on grep-only](https://sourcegraph.com/blog/best-ai-coding-tools)).
6. **Provenance** — GitHub Artifact Attestations = SLSA Build L2; reusable workflows = L3 ([docs](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations)). SLSA Source Track is how you mark **human vs agent** commits ([Crash Override writeup](https://crashoverride.com/resources/knowledge-base/provenance/slsa-source-track)).

### 2.2 Adjacent, not in v1

- **A2A** ([a2aproject/A2A](https://github.com/a2aproject/A2A)) — agent-to-agent. Use later for executor-to-executor handoff. MCP is agent-to-tool; do not conflate.
- **MCP** — allowlist servers per lease. Default: GitHub, Sourcebot, Turbo query. Deny: unrestricted shell, production DB.
- **Strapi** — CMS with MCP. Only if a content app is in `apps/`. Not the factory.
- **Bit** — component graph. Optional later if Turbo workspaces fragment.
- **WarpBuild** — faster GHA runners. Swap-in CI, not a product feature.
- **Safeguard.sh** — commercial SLSA/SBOM. Optional scanner, not the ledger.
- **Manus** — one executor. Keep it. Do not triangulate through a fake connector to hide writes.

### 2.3 Founder inventory (what goes in `apps/` later)

Confirmed on GitHub `proclean808` (search returned 51 repos; first page sampled):

| Repo | Visibility | Note |
|---|---|---|
| `venture_vault` | public | Manus-built |
| `SpockTrade` | private | trading — this is the trader, not a menu app |
| `T-Max` | private | |
| `EasyStreetCap` | private | loan workflow |

**Do not merge these in v0.** v0 is the factory repo (control plane + Turbo skeleton). Apps are adopted one at a time with a lease.

---

## 3. Architecture

### 3.1 Design constraints (non-negotiable)

1. **One writer per worktree.** Two agents on the same files is the failure mode Conductor, Symphony, and Omnigent all independently rediscovered.
2. **Git is the bus.** GitHub is the remote. No “magic partition” on Grok’s disk. No Manus-side hidden copy as source of truth.
3. **Leases expire.** Default 4h or until PR opens, whichever first.
4. **Attest or it does not merge.** Branch protection: required check `aptm-ledger` + `attestations`.
5. **Executors are plugins.** `cursor | codex | claude | manus | openclaw | hermes | copilot`.
6. **This box is not the factory.** Grok App Builder: Debian micro-VM, no Docker, `NPM_CONFIG_IGNORE_SCRIPTS=true`, idle prune 1800s, restore = empty template.

### 3.2 System context

```
Human (founder)
    │  policy, approve, merge
    ▼
APTM Control Plane  (local daemon + GitHub App)
    │
    ├── Lease API          POST /leases  {repo, paths[], executor, skills[]}
    ├── Policy engine      allow paths, deny secrets, MCP allowlist
    ├── Ledger             append-only JSONL + GH check run
    ├── Attestor           gh attestation / SLSA provenance
    └── Indexer hook       Sourcebot webhook on push
            │
            ▼
     GitHub repo: proclean808/factory   (Turbo/Nx monorepo)
            │
            ├── apps/*        adopted products (later)
            ├── packages/*    shared
            ├── skills/*      pinned SKILL.md
            ├── .aptm/        policy.yml, executors.yml
            └── .github/      workflows, CODEOWNERS, required checks
            │
            ▼
     Worktree lease  ~/factory-leases/<lease-id>
            │  single writer
            ▼
     Executor process (Cursor/Codex/Claude/Manus/…)
```

### 3.3 Core objects

```ts
type Lease = {
  id: string;                     // ulid
  repo: "proclean808/factory";
  ref: string;                    // base sha
  branch: `lease/${id}`;
  worktree: string;               // absolute path
  paths: string[];                // sparse-checkout
  executor: ExecutorId;
  skills: { slug: string; version: string }[];  // no "latest"
  mcp: string[];                  // allowlist
  actor: { kind: "human" | "agent"; id: string; model?: string };
  expiresAt: string;
  state: "open" | "pr" | "merged" | "expired" | "aborted";
};

type LedgerEvent =
  | { type: "lease.open"; lease: Lease }
  | { type: "file.write"; leaseId: string; path: string; sha256: string }
  | { type: "cmd"; leaseId: string; argv: string[]; exit: number }
  | { type: "skill.use"; leaseId: string; slug: string; version: string }
  | { type: "lease.close"; leaseId: string; pr?: number };
```

### 3.4 Airlock (honest version)

The earlier “no flags / both doors / jig’s up” pattern is **rejected**. The airlock that ships:

1. Open door A: `git fetch` + `git worktree add` + `sparse-checkout set <paths>`.
2. Door A locked: lease file with PID + executor id; `fs.watch` / gitolite-style `update` hook refuses other writers.
3. Work happens.
4. Close door A: `git diff` recorded, commits use `GIT_AUTHOR_NAME=aptm-agent+<executor>` and a trailer:
   ```
   Aptm-Lease: <id>
   Aptm-Executor: cursor@composer-2.5
   Aptm-Skills: @openclaw/demo@1.4.2
   ```
5. Open door B: `git push` + PR. Merge only if ledger check + attestation succeed.
6. Never both doors open. Never force-push to `main`.

This is the same isolation Conductor uses ([worktree docs](https://www.conductor.build/docs/concepts/git-worktrees)) plus a **ledger** they do not have.

### 3.5 Monorepo layout (v0)

```
factory/
  apps/
    _placeholder/          # turbo hello, not a product
  packages/
    aptm-cli/              # lease, status, close
    aptm-policy/           # path + secret rules
    aptm-ledger/           # event schema + verify
  skills/
    README.md              # pin from ClawHub, do not vendor 10k skills
  .aptm/
    policy.yml
    executors.yml
  turbo.json               # or nx.json — pick ONE in v0
  pnpm-workspace.yaml
  AGENTS.md                # hierarchical: root + per-app
  .github/
    workflows/
      ci.yml               # turbo run build --affected
      attest.yml           # actions/attest-build-provenance
      aptm-ledger.yml      # verify trailers + ledger artifact
    CODEOWNERS
    CODEOWNERS
```

**v0 pick: Turborepo**, not Nx. Reason: 3–10 JS apps, Vercel-native, `npx create-turbo@latest`, lower ceremony ([startup comparison](https://kanopylabs.com/blog/turborepo-vs-nx-monorepo)). Switch to Nx when generators + distributed CI become the bottleneck. Do not run both.

### 3.6 Skill + MCP policy

```yaml
# .aptm/policy.yml
sparse_default:
  - "apps/${APP}/**"
  - "packages/**"
deny_paths:
  - "**/.env"
  - "**/secrets/**"
  - "**/*credential*"
skills:
  require_pin: true
  allow_registries: ["clawhub.ai"]
mcp:
  allow:
    - github
    - sourcebot
    - turbo-query
  deny:
    - filesystem-unrestricted
    - prod-db
executors:
  manus:
    notes: "Hosted. Pull/push via GitHub only. No disk share with Grok."
  cursor:
    notes: "Local or cloud VM. Cloud VM is a different lease host."
```

Skills follow [agentskills.io](https://agentskills.io): folder + `SKILL.md`. Copilot, Claude, Cursor already load `.github/skills`, `.claude/skills`, `.agents/skills` ([GitHub changelog](https://github.blog/changelog/2025-12-18-github-copilot-now-supports-agent-skills/)). APTM **pins** and **records** which skill version ran; it does not invent a fourth skill format.

### 3.7 Control plane runtime (v0)

Local daemon (Go or TypeScript). Why local: Conductor/Hermes/OpenClaw already assume the Mac. GitHub App for checks + PR comments.

| Component | v0 | v1 |
|---|---|---|
| CLI `aptm lease` | yes | |
| GitHub Action verifier | yes | |
| Desktop UI | no — use Conductor or Cursor as the pane | optional |
| Multi-machine | no | remote lease host |
| Manus API executor | stub | `open.manus.ai` task with GitHub PR as output |

---

## 4. Security model

### 4.1 Threats (SLSA-shaped, agent-extended)

Mapped from [SLSA threats](https://slsa.dev/spec/latest/threats-overview) plus agent-specific:

| ID | Threat | Control |
|---|---|---|
| T1 | Two executors edit the same files | Exclusive lease + worktree hook |
| T2 | Agent reads `.env` / prod secrets | deny_paths + no .env in repo (1Password/GitHub Secrets) |
| T3 | Unpinned skill (`latest`) supplies hostile SKILL.md | require_pin + ClawHub digest |
| T4 | MCP server with shell = RCE | MCP allowlist per lease |
| T5 | Prompt injection via untrusted skill/docs | Skills treated as code: review + pin; no auto-update |
| T6 | “It was the agent” attribution wash | Commit trailers + SLSA Source Track `authored_by` |
| T7 | Build not the same as reviewed tree | GitHub attestations, reusable workflow isolation (L3) |
| T8 | Grok/Manus/Cursor each think they own disk | GitHub is SoT. No disk sharing across vendors |
| T9 | Hidden history / force-push / both doors | Branch protection, signed commits, no lease on `main` |
| T10 | Dependency confusion in agent-added packages | pnpm overrides + attest + CI |

### 4.2 Trust boundaries

```
[untrusted] executor model output
      │  may only write inside lease worktree paths
      ▼
[trusted] aptm daemon + git hooks   (local, founder machine)
      │  signed commits
      ▼
[trusted] GitHub                    (branch protection, attestations)
      │
      ▼
[trusted] CI reusable workflow      (isolated job, SLSA L3 path)
```

Grok App Builder sits **outside** all three. It may comment on a gist. It may not hold the repo.

### 4.3 Identity

- Humans: GitHub user (`proclean808`).
- Agents: bot identities `aptm-cursor`, `aptm-codex`, `aptm-manus`, … each with a PAT scoped to the factory repo, contents: write, PRs: write, attestations: write. No org-owner tokens.
- Commits: author = bot, committer = `aptm-daemon`. Trailer is canonical, not the display name.

### 4.4 Data

- Ledger events: stored as a build artifact and as `.aptm/ledger/<date>.jsonl` on a `ledger` branch (append-only, protected).
- No prompt dumps in the public repo. Prompts hashed; full text only on the founder machine.
- Sourcebot index: self-hosted, not a SaaS dump of private `SpockTrade`.

### 4.5 What we will not build

- Covert airlock, flag-free history, or “triangulate Manus so Grok does not know.”
- A fake trading venue or anything that conceals live vs simulated markets (SpockTrade must label paper vs live in its own app, not here).
- Running untrusted agent code on Grok’s VM.

---

## 5. Implementation-grade build handoff

### 5.1 Repo to create

```
gh repo create proclean808/factory --private --description "APTM factory — Turbo monorepo + lease ledger"
```

Do this on the founder machine or via GitHub API. **Do not clone into /workspace.**

### 5.2 v0 milestone (one week, one writer)

**M0 — skeleton (day 1)**

```bash
npx create-turbo@latest factory --package-manager pnpm
cd factory
# add .aptm/policy.yml, AGENTS.md, skills/.gitkeep
# add packages/aptm-cli stub
```

CI:

```yaml
# .github/workflows/ci.yml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - run: pnpm install --frozen-lockfile
      - run: pnpm dlx turbo run build test --affected
```

**M1 — lease CLI (days 2–4)**

Commands:

```
aptm lease open  --paths apps/web --executor cursor --skills @openclaw/demo@1.4.2
aptm lease status
aptm lease close --pr
aptm lease abort
```

Implementation notes:

- `git worktree add -b lease/<ulid> .worktrees/<ulid> HEAD`
- `git sparse-checkout init --cone && git sparse-checkout set <paths>`
- lockfile `.aptm/leases/<id>.lock` with pid
- `prepare-commit-msg` hook injects trailers
- `pre-push` hook refuses push if lease expired or paths escaped

**M2 — GitHub checks (days 5–6)**

- Action reads PR commits, requires `Aptm-Lease` trailer on agent commits.
- `actions/attest-build-provenance` on release artifacts.
- CODEOWNERS: `/.aptm/ @proclean808` `/.github/ @proclean808`

**M3 — Sourcebot (day 7, optional)**

Point Sourcebot at `factory` + selected private repos. Do not index secrets. Config lives outside the factory or in a private ops repo.

### 5.3 v1 (after first real app)

1. Adopt **one** app under `apps/` — recommend `venture_vault` (public, already TypeScript) as the dry run. **Not** SpockTrade first (private, financial).
2. Add Manus executor: Manus task clones `lease/*` branch via GitHub, pushes PR, never shares Grok disk.
3. Pin a ClawHub skill that encodes **this** factory’s policy as `SKILL.md`.
4. SLSA Source Track fields on attestations (`authored_by: autonomous_agent | human | co_authored`).

### 5.4 Explicit non-goals for v0

- Nx, Bit, Strapi, A2A federation
- Desktop GUI (use Conductor as the pane if desired)
- Multi-tenant SaaS
- Grok live preview
- Merging all 51 repos

### 5.5 Acceptance tests

| ID | Test | Pass |
|---|---|---|
| A1 | Two `aptm lease open` on overlapping paths | second fails |
| A2 | Agent writes outside `paths` | hook rejects commit |
| A3 | Commit without trailer from executor bot | check run fails |
| A4 | Human commit on a non-lease branch | allowed |
| A5 | `turbo run build --affected` after lease PR | CI green on touched packages only |
| A6 | Skill listed as `@foo@latest` | CLI rejects |
| A7 | `.env` in sparse paths | policy denies lease |
| A8 | Force-push to `main` | GitHub protection blocks |

### 5.6 Stack freeze (v0)

| Piece | Choice | Why |
|---|---|---|
| Language (CLI) | TypeScript (in-repo) or Go | TS if one toolchain; Go if you want a static binary |
| Package manager | pnpm | Turbo default |
| Node | 22 LTS | |
| CI | GitHub Actions | attestations built-in |
| Registry | GitHub Packages or npm later | not ClawHub for code |
| Secrets | GitHub Environments | never in git |

### 5.7 First commands (founder machine)

```bash
# already forked
#   proclean808/{turborepo,nx,clawhub,openclaw,sourcebot,slsa,agentskills,A2A,hermes-agent,cli}

gh repo create proclean808/factory --private
npx create-turbo@latest factory --package-manager pnpm
# implement packages/aptm-cli from this doc
```

If Conductor is installed: add `factory` as a repo, sparse-select `packages/aptm-cli` for the first agent, **still** take the lease via `aptm` so the ledger exists. Conductor without APTM is just worktrees.

---

## 6. Sources (cited)

- SLSA: https://slsa.dev / https://github.com/slsa-framework/slsa
- GitHub attestations: https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations
- GitHub attestations launch: https://github.blog/news-insights/product-news/introducing-artifact-attestations-now-in-public-beta/
- Agent authorship / SLSA Source Track: https://crashoverride.com/resources/knowledge-base/provenance/slsa-source-track
- Turborepo: https://github.com/vercel/turborepo — “build system for coding agents”
- Nx vs Turbo: https://nx.dev/docs/guides/adopting-nx/from-turborepo · https://kanopylabs.com/blog/turborepo-vs-nx-monorepo
- Conductor worktrees: https://www.conductor.build/docs/concepts/git-worktrees
- Orchestrator category: https://openalternative.co/blog/best-ai-coding-agent-orchestrators · https://jackkora.com/p/mapping-the-ai-coding-orchestrator · https://rywalker.com/research/cloud-coding-agent-platforms
- Omnigent: https://www.techtimes.com/articles/318419/20260615/ai-agent-orchestration-gets-a-control-plane-databricks-open-sources-omnigent.htm
- Symphony: https://openai.com/index/open-source-codex-orchestration-symphony/
- Warp Oz: https://www.warp.dev/blog/multi-harness-cloud-agent-orchestration
- Atlassian loops: https://www.atlassian.com/blog/jira/governed-agent-loops
- Agent Skills spec: https://agentskills.io · https://github.com/agentskills/agentskills
- Copilot skills: https://github.blog/changelog/2025-12-18-github-copilot-now-supports-agent-skills/
- ClawHub / OpenClaw: https://github.com/openclaw/clawhub · https://docs.openclaw.ai
- MCP: https://modelcontextprotocol.io · A2A: https://a2a-protocol.org/latest/
- Hermes: https://github.com/NousResearch/hermes-agent
- Sourcebot: https://github.com/sourcebot-dev/sourcebot
- Sourcegraph scale limit: https://sourcegraph.com/blog/best-ai-coding-tools
- Manus: https://manus.im · https://help.manus.im

---

## 7. Decision log

| Decision | Choice | Revisit when |
|---|---|---|
| Public name | not “AutoPilot Turbo MonoRepo” | trademark search |
| Build system | Turborepo | >10 apps or need generators |
| Isolation | git worktree, not Docker | untrusted skills from the internet |
| First adopted app | none in v0; vault later | M0 green |
| Manus | GitHub-only I/O | Manus ships a GitHub App |
| Grok sandbox | out of band | never |

---

*End of handoff. Next concrete action: `gh repo create proclean808/factory --private` on a real machine, then M0.*
