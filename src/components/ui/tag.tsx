import { cn } from "@/lib/utils";

type TagTone = "default" | "signal" | "accent" | "muted";

const tones: Record<TagTone, string> = {
  default:
    "border-[var(--line-soft)] bg-white/5 text-[var(--fg)] dark:bg-white/[0.04]",
  signal:
    "border-[color-mix(in_oklab,var(--signal)_35%,transparent)] bg-[color-mix(in_oklab,var(--signal)_12%,transparent)] text-[var(--signal)]",
  accent:
    "border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] text-[var(--accent)]",
  muted: "border-[var(--line-soft)] bg-transparent text-[var(--muted)]",
};

/** GitHub-topic style label */
export function Tag({
  children,
  tone = "default",
  className,
  dot,
}: {
  children: React.ReactNode;
  tone?: TagTone;
  className?: string;
  dot?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {dot ? (
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ background: dot }}
          aria-hidden
        />
      ) : null}
      {children}
    </span>
  );
}

export function TagList({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>{children}</div>
  );
}
