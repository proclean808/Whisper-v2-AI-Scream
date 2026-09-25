import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  open: "bg-lease/15 text-lease border-lease/30",
  pr: "bg-warn/15 text-warn border-warn/30",
  merged: "bg-ok/15 text-ok border-ok/30",
  aborted: "bg-bad/15 text-bad border-bad/30",
  expired: "bg-faint/15 text-faint border-border",
  mute: "bg-subtle text-muted border-border",
  pass: "bg-ok/15 text-ok border-ok/30",
  running: "bg-execution/15 text-execution border-execution/30",
  blocked: "bg-warn/15 text-warn border-warn/30",
  ready: "bg-ok/15 text-ok border-ok/30",
};

export function Badge({
  tone = "mute",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: keyof typeof tones }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs uppercase tracking-wide",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
