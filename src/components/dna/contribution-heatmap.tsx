"use client";

import { motion } from "framer-motion";
import type { ContributionDay } from "@/lib/types";
import { Tag } from "@/components/ui/tag";

function intensity(count: number) {
  if (count === 0) return "bg-white/5";
  if (count < 2) return "bg-[color-mix(in_oklab,var(--signal)_28%,transparent)]";
  if (count < 5) return "bg-[color-mix(in_oklab,var(--signal)_48%,transparent)]";
  if (count < 10) return "bg-[color-mix(in_oklab,var(--signal)_72%,transparent)]";
  return "bg-[var(--accent)]";
}

export function ContributionHeatmap({
  contributions,
  schedule,
  reason,
}: {
  contributions: ContributionDay[];
  schedule: string;
  reason: string;
}) {
  const days = contributions.slice(-119);
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone="signal">{schedule}</Tag>
        <p className="line-clamp-1 min-w-0 flex-1 text-xs text-[var(--muted)]">
          {reason}
        </p>
      </div>
      <div className="overflow-x-auto">
        <div className="flex min-w-[360px] gap-0.5">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-0.5">
              {week.map((day, di) => (
                <motion.div
                  key={day.date}
                  title={`${day.date}: ${day.count} contributions`}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (wi * 7 + di) * 0.002 }}
                  className={`h-2 w-2 rounded-[2px] ${intensity(day.count)}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
