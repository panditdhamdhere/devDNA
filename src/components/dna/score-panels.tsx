"use client";

import type { DeveloperDnaReport } from "@/lib/types";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Progress } from "@/components/ui/progress";
import { Tag } from "@/components/ui/tag";

function ScoreRow({
  label,
  score,
  meta,
  detail,
  tone = "signal",
  compact,
}: {
  label: string;
  score: number;
  meta?: React.ReactNode;
  detail?: string;
  tone?: "signal" | "accent";
  compact?: boolean;
}) {
  return (
    <div
      className={`border-b border-[var(--line-soft)] last:border-b-0 ${
        compact ? "py-2" : "py-5"
      }`}
    >
      <div className="mb-1 flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <span className={`font-medium text-[var(--fg)] ${compact ? "text-xs" : "text-sm"}`}>
            {label}
          </span>
          {meta}
        </div>
        <span
          className={`shrink-0 font-mono font-semibold tabular-nums ${
            compact ? "text-sm" : "text-xl"
          } ${tone === "accent" ? "text-[var(--accent)]" : "text-[var(--signal)]"}`}
        >
          <AnimatedNumber value={score} />
        </span>
      </div>
      <Progress
        value={score}
        className={compact ? "mb-0 h-1" : "mb-2"}
        indicatorClassName={tone === "accent" ? "!bg-[var(--accent)]" : undefined}
      />
      {!compact && detail ? (
        <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{detail}</p>
      ) : null}
    </div>
  );
}

export function ScorePanels({
  report,
  compact = false,
}: {
  report: DeveloperDnaReport;
  compact?: boolean;
}) {
  const { dna } = report;
  return (
    <div>
      <ScoreRow
        compact={compact}
        label="Commits"
        score={dna.commitMessageScore}
        meta={<Tag tone="muted">{dna.commitGrade}</Tag>}
        detail={
          dna.commitExamples.length
            ? dna.commitExamples
                .slice(0, 2)
                .map((e) => `"${e.message}" (${e.score}/10)`)
                .join(" · ")
            : undefined
        }
      />
      <ScoreRow
        compact={compact}
        label="Consistency"
        score={dna.consistencyScore}
        meta={
          <Tag tone="muted">
            {dna.longestStreak}d / {dna.currentStreak}d
          </Tag>
        }
      />
      <ScoreRow compact={compact} label="Testing" score={dna.testingScore} />
      <ScoreRow compact={compact} label="Docs" score={dna.documentationScore} />
      <ScoreRow
        compact={compact}
        label="AI"
        score={dna.aiUsageScore}
        meta={<Tag tone="signal">{dna.aiUsageLevel}</Tag>}
      />
      <ScoreRow
        compact={compact}
        label="Chaos"
        score={dna.chaosIndex}
        tone="accent"
        meta={<Tag tone="accent">{dna.chaosLevel}</Tag>}
      />
      <div className={`border-b-0 ${compact ? "pt-2" : "py-5"}`}>
        <Tag tone="signal">{dna.engineeringStyle}</Tag>
      </div>
    </div>
  );
}
