"use client";

import { motion } from "framer-motion";
import type { FunStats } from "@/lib/types";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const items: { key: keyof FunStats; label: string; suffix?: string }[] = [
  { key: "estimatedTabsOpen", label: "Estimated Tabs Open" },
  { key: "averageDebugSessionMinutes", label: "Avg Debug Session", suffix: " min" },
  { key: "likelihoodOfGooglingErrors", label: "Likelihood of Googling Errors", suffix: "%" },
  {
    key: "probabilityOfItWorksOnMyMachine",
    label: 'Probability of "It works on my machine"',
    suffix: "%",
  },
  { key: "chanceOfWritingTodos", label: "Chance of Writing TODOs", suffix: "%" },
  { key: "estimatedKeyboardWear", label: "Estimated Keyboard Wear", suffix: "%" },
  { key: "estimatedStackOverflowVisits", label: "Estimated Stack Overflow Visits" },
];

export function FunStatsGrid({ stats }: { stats: FunStats }) {
  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Estimated Coffee Consumption</CardTitle>
          <CardDescription>{stats.coffeeReason}</CardDescription>
        </CardHeader>
        <div className="font-[family-name:var(--font-display)] text-4xl font-bold text-amber-300">
          <AnimatedNumber value={stats.estimatedCoffeeCupsPerDay} /> cups/day
        </div>
      </Card>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <motion.div
            key={item.key}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
          >
            <Card className="h-full">
              <div className="text-xs uppercase tracking-wide text-slate-400">
                {item.label}
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                <AnimatedNumber value={stats[item.key] as number} />
                {item.suffix ?? ""}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
