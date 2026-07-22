"use client";

import { motion } from "framer-motion";
import type { ContributionDay } from "@/lib/types";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function intensity(count: number) {
  if (count === 0) return "bg-white/5";
  if (count < 2) return "bg-cyan-900/70";
  if (count < 5) return "bg-cyan-700/80";
  if (count < 10) return "bg-cyan-400/80";
  return "bg-lime-400";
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
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Coding Schedule</CardTitle>
        <CardDescription>
          <span className="font-semibold text-lime-300">{schedule}</span> — {reason}
        </CardDescription>
      </CardHeader>
      <div className="overflow-x-auto pb-1">
        <div className="flex min-w-[420px] gap-1">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {week.map((day, di) => (
                <motion.div
                  key={day.date}
                  title={`${day.date}: ${day.count} contributions`}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (wi * 7 + di) * 0.004 }}
                  className={`h-3 w-3 rounded-[3px] ${intensity(day.count)}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
