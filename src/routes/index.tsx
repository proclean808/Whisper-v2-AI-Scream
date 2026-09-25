import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Lock, Radio, Server, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  childrenOf,
  loadState,
  resetState,
  saveState,
  sendMessage,
} from "@/lib/whisper/store";
import type { Channel, EvidenceNode, WhisperState } from "@/lib/whisper/types";

export const Route = createFileRoute("/")({ component: WhisperScream });

function WhisperScream() {
  const [state, setState] = useState<WhisperState>(() => loadState());
  const [channel, setChannel] = useState<Channel>("whisper");
  const [draft, setDraft] = useState("");
  const [openEvidence, setOpenEvidence] = useState<string | null>("m1");
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setState(loadState());
  }, []);
  useEffect(() => {
    saveState(state);
  }, [state]);
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "end" });
  }, [state.messages, state.selectedId]);

  const thread = state.threads.find((t) => t.id === state.selectedId) ?? state.threads[0];
  const messages = state.messages.filter((m) => m.threadId === thread?.id);

  function send() {
    const next = sendMessage(state, { channel, body: draft });
    if (next === state) return;
    setState(next);
    setDraft("");
  }

  return (
    <div className="ws-arc flex min-h-dvh flex-col bg-bg">
      <header className="flex h-20 shrink-0 items-center justify-between border-b border-border px-4 sm:px-6">
        <div className="min-w-0">
          <p className="font-display text-lg font-semibold tracking-[0.28em] text-fg">
            WHISPER
            <span className="mx-2 text-faint">/</span>
            SCREAM
          </p>
          <p className="truncate font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
            Secure chat · recursive evidence · MCP
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ok">
            <span className="ws-ready size-2 rounded-full bg-ok" />
            Sealed
          </span>
        </div>
      </header>

      <div className="flex flex-1 flex-col md:flex-row">
        <aside className="flex shrink-0 gap-1 overflow-x-auto border-b border-border p-2 md:w-56 md:flex-col md:overflow-y-auto md:border-r md:border-b-0 md:p-3">
          {state.threads.map((t) => (
            <button
              key={t.id}
              onClick={() => setState({ ...state, selectedId: t.id })}
              className={cn(
                "flex h-14 min-w-40 shrink-0 flex-col justify-center rounded-md px-3 text-left transition-colors duration-150 md:min-w-0 md:w-full",
                t.id === thread?.id ? "bg-subtle text-fg" : "text-muted hover:bg-subtle/60 hover:text-fg",
              )}
            >
              <span className="flex items-center gap-2 text-sm font-medium">
                {t.sealed ? <Lock className="size-3.5" strokeWidth={1.75} /> : <Radio className="size-3.5" strokeWidth={1.75} />}
                {t.title}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-faint">{t.desk}</span>
            </button>
          ))}
          <button
            className="mt-auto hidden h-10 items-center justify-center rounded-md px-3 text-xs text-faint hover:text-fg md:flex"
            onClick={() => {
              setState(resetState());
              setOpenEvidence("m1");
            }}
          >
            Reset seed
          </button>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex-1 space-y-3 p-4 sm:p-6">
            {messages.map((m) => {
              const mine = m.author === "you";
              const nodes = state.evidence.filter((e) => m.evidenceIds.includes(e.id));
              const open = openEvidence === m.id;
              return (
                <article key={m.id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "w-full max-w-xl rounded-xl border bg-surface p-4 shadow-panel",
                      m.channel === "scream" ? "border-scream/30" : "border-border",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                        {m.channel} · {m.author}
                      </p>
                      <time className="font-mono text-[10px] tabular-nums text-faint">
                        {m.at.slice(11, 19)}
                      </time>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-fg">{m.body}</p>
                    {m.mcp ? (
                      <p className="mt-2 font-mono text-[11px] text-muted">
                        {m.mcp.tool} · {m.mcp.status} · {m.mcp.latencyMs}ms
                      </p>
                    ) : null}
                    {nodes.length > 0 ? (
                      <button
                        className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted hover:text-fg"
                        onClick={() => setOpenEvidence(open ? null : m.id)}
                      >
                        {open ? "Hide evidence" : `Evidence · ${nodes.length}`}
                      </button>
                    ) : null}
                    {open ? <EvidenceTree roots={nodes} all={state.evidence} /> : null}
                  </div>
                </article>
              );
            })}
            <div ref={bottom} />
          </div>

          <form
            className="border-t border-border bg-surface p-3 sm:p-4"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <div className="mb-2 flex gap-1">
              {(["whisper", "scream", "mcp"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setChannel(c)}
                  className={cn(
                    "h-9 rounded-sm px-3 font-mono text-[11px] uppercase tracking-wider",
                    channel === c ? "bg-accent text-accent-fg" : "text-muted hover:bg-subtle hover:text-fg",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  channel === "whisper"
                    ? "Whisper only what matters"
                    : channel === "scream"
                      ? "Scream a broadcast"
                      : "MCP tool receipt"
                }
                className="h-11 min-w-0 flex-1 rounded-md border border-border bg-bg px-3 text-sm text-fg placeholder:text-faint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              />
              <Button type="submit" disabled={!draft.trim()}>
                Seal
              </Button>
            </div>
          </form>
        </main>

        <aside className="hidden w-72 shrink-0 border-l border-border p-4 lg:block">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Control plane</p>
          <ul className="mt-3 space-y-3 text-sm text-muted">
            <Li icon={Lock} title="Whisper" body="Sealed envelope. Recursive hash chain." />
            <Li icon={Radio} title="Scream" body="Broadcast lane. Unsealed receipt." />
            <Li icon={Server} title="MCP" body="Pinned tools. Fail closed if unsigned." />
            <Li icon={Shield} title="Evidence" body="Parent → witness → attestation → MCP." />
          </ul>
        </aside>
      </div>
    </div>
  );
}

function Li({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Lock;
  title: string;
  body: string;
}) {
  return (
    <li className="flex gap-2">
      <Icon className="mt-0.5 size-3.5 shrink-0 text-faint" strokeWidth={1.75} />
      <div>
        <p className="text-fg">{title}</p>
        <p className="text-xs text-faint">{body}</p>
      </div>
    </li>
  );
}

function EvidenceTree({ roots, all }: { roots: EvidenceNode[]; all: EvidenceNode[] }) {
  return (
    <ol className="mt-3 space-y-2 border-t border-border pt-3">
      {roots.map((n) => (
        <EvidenceItem key={n.id} node={n} all={all} depth={0} />
      ))}
    </ol>
  );
}

function EvidenceItem({
  node,
  all,
  depth,
}: {
  node: EvidenceNode;
  all: EvidenceNode[];
  depth: number;
}) {
  const kids = useMemo(() => childrenOf(all, node.id), [all, node.id]);
  return (
    <li style={{ marginLeft: depth * 12 }}>
      <div className="rounded-md bg-subtle px-3 py-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-faint">
          {node.kind}
          {node.sealed ? " · sealed" : " · open"}
        </p>
        <p className="text-sm text-fg">{node.label}</p>
        <p className="font-mono text-[11px] text-muted">{node.digest}</p>
      </div>
      {kids.length > 0 ? (
        <ol className="mt-2 space-y-2">
          {kids.map((k) => (
            <EvidenceItem key={k.id} node={k} all={all} depth={depth + 1} />
          ))}
        </ol>
      ) : null}
    </li>
  );
}
