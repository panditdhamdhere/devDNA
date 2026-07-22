"use client";

import { motion } from "framer-motion";
import type { DeveloperDnaReport } from "@/lib/types";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

function ScoreCard({
  title,
  score,
  subtitle,
  reason,
  delay = 0,
}: {
  title: string;
  score: number;
  subtitle: string;
  reason: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <Card className="h-full">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{subtitle}</CardDescription>
            </div>
            <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-cyan-300">
              <AnimatedNumber value={score} />
            </div>
          </div>
        </CardHeader>
        <Progress value={score} className="mb-3" />
        <p className="text-sm leading-relaxed text-slate-300">{reason}</p>
      </Card>
    </motion.div>
  );
}

export function ScorePanels({ report }: { report: DeveloperDnaReport }) {
  const { dna } = report;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ScoreCard
        title="Commit Message Score"
        score={dna.commitMessageScore}
        subtitle={`${dna.commitGrade} — quality of recent commit messages`}
        reason={
          dna.commitExamples.length
            ? `Samples: ${dna.commitExamples
                .slice(0, 3)
                .map((e) => `"${e.message}" (${e.score}/10)`)
                .join(" · ")}`
            : "Not enough commit messages available to sample."
        }
      />
      <ScoreCard
        title="Consistency Score"
        score={dna.consistencyScore}
        subtitle={`Longest streak ${dna.longestStreak}d · Current ${dna.currentStreak}d`}
        reason="Derived from your public contribution calendar density and streak patterns."
        delay={0.05}
      />
      <ScoreCard
        title="Testing Discipline"
        score={dna.testingScore}
        subtitle="tests/, vitest, jest, forge, hardhat, coverage…"
        reason={dna.testingReason}
        delay={0.1}
      />
      <ScoreCard
        title="Documentation Score"
        score={dna.documentationScore}
        subtitle="README, descriptions, docs, badges"
        reason={dna.documentationReason}
        delay={0.15}
      />
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Favorite Engineering Style</CardTitle>
          <CardDescription>{dna.engineeringStyle}</CardDescription>
        </CardHeader>
        <p className="text-sm text-slate-300">{dna.engineeringStyleReason}</p>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>AI Usage Score</CardTitle>
          <CardDescription>
            <Badge className="bg-cyan-400/15 text-cyan-200">{dna.aiUsageLevel}</Badge>
          </CardDescription>
        </CardHeader>
        <Progress value={dna.aiUsageScore} className="mb-3" />
        <p className="text-sm text-slate-300">{dna.aiUsageReason}</p>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Chaos Index</CardTitle>
          <CardDescription>
            <Badge className="bg-fuchsia-400/15 text-fuchsia-200">
              {dna.chaosLevel}
            </Badge>
          </CardDescription>
        </CardHeader>
        <Progress
          value={dna.chaosIndex}
          className="mb-3"
          indicatorClassName="from-fuchsia-400 to-amber-300"
        />
        <p className="text-sm text-slate-300">{dna.chaosReason}</p>
      </Card>
    </div>
  );
}
