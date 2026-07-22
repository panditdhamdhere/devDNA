"use client";

import type { FunStats } from "@/lib/types";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Tag } from "@/components/ui/tag";

const items: { key: keyof FunStats; label: string; suffix?: string }[] = [
  { key: "estimatedTabsOpen", label: "Tabs" },
  { key: "averageDebugSessionMinutes", label: "Debug", suffix: "m" },
  { key: "likelihoodOfGooglingErrors", label: "Google err", suffix: "%" },
  {
    key: "probabilityOfItWorksOnMyMachine",
    label: "Works locally",
    suffix: "%",
  },
  { key: "chanceOfWritingTodos", label: "TODOs", suffix: "%" },
  { key: "estimatedKeyboardWear", label: "KB wear", suffix: "%" },
  { key: "estimatedStackOverflowVisits", label: "SO visits" },
];

export function FunStatsGrid({
  stats,
  compact = false,
}: {
  stats: FunStats;
  compact?: boolean;
}) {
  const shown = compact ? items.slice(0, 5) : items;

  return (
    <div className={compact ? "space-y-2" : "space-y-8"}>
      <Tag tone="accent">
        <AnimatedNumber value={stats.estimatedCoffeeCupsPerDay} /> cups/day
      </Tag>
      {!compact ? (
        <p className="text-sm text-[var(--muted)]">{stats.coffeeReason}</p>
      ) : null}
      <dl className={compact ? "space-y-1" : "grid gap-x-8 gap-y-5 sm:grid-cols-2"}>
        {shown.map((item) => (
          <div
            key={item.key}
            className="flex items-baseline justify-between gap-2 border-b border-[var(--line-soft)] pb-1"
          >
            <dt className={`text-[var(--muted)] ${compact ? "text-xs" : "text-sm"}`}>
              {item.label}
            </dt>
            <dd
              className={`font-mono font-semibold tabular-nums text-[var(--fg)] ${
                compact ? "text-sm" : "text-lg"
              }`}
            >
              <AnimatedNumber value={stats[item.key] as number} />
              {item.suffix ?? ""}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
