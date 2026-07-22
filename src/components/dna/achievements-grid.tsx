"use client";

import { motion } from "framer-motion";
import type { Achievement, Rarity } from "@/lib/types";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const rarityStyles: Record<Rarity, string> = {
  common: "border-slate-500/40 from-slate-500/20 to-transparent",
  uncommon: "border-lime-400/40 from-lime-400/20 to-transparent",
  rare: "border-cyan-400/50 from-cyan-400/25 to-transparent",
  epic: "border-fuchsia-400/50 from-fuchsia-400/25 to-transparent",
  legendary: "border-amber-300/60 from-amber-300/30 to-transparent",
};

export function AchievementsGrid({ achievements }: { achievements: Achievement[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Unlock Achievements</CardTitle>
        <CardDescription>
          {achievements.length} badges earned from your public GitHub trail
        </CardDescription>
      </CardHeader>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((badge, i) => (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "rounded-2xl border bg-gradient-to-br p-4",
              rarityStyles[badge.rarity],
            )}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-2xl" aria-hidden>
                {badge.icon}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-slate-300">
                {badge.rarity}
              </span>
            </div>
            <div className="font-semibold text-white">{badge.name}</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {badge.description}
            </p>
          </motion.div>
        ))}
        {achievements.length === 0 ? (
          <p className="text-sm text-slate-400">
            Keep shipping — achievements unlock as your public graph grows.
          </p>
        ) : null}
      </div>
    </Card>
  );
}
