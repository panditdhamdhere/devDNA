"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { DeveloperDnaReport } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import { LanguageDonut } from "@/components/dna/language-donut";
import { ContributionHeatmap } from "@/components/dna/contribution-heatmap";
import { PowerGauge } from "@/components/dna/power-gauge";
import { ScorePanels } from "@/components/dna/score-panels";
import { AchievementsGrid } from "@/components/dna/achievements-grid";
import { FunStatsGrid } from "@/components/dna/fun-stats";
import { ExtrasPanel } from "@/components/dna/extras-panel";
import { ShareCard } from "@/components/share/share-card";
import { CompletionConfetti } from "@/components/dna/completion-confetti";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function DnaDashboard({ report }: { report: DeveloperDnaReport }) {
  const { profile, dna } = report;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8">
      <CompletionConfetti fire />

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(163,230,53,0.12),transparent_35%)]" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatarUrl}
              alt={`${profile.login} avatar`}
              width={96}
              height={96}
              className="h-24 w-24 rounded-3xl border border-white/20 shadow-xl"
            />
            <div>
              <Badge className="mb-2 bg-lime-400/15 text-lime-200">
                Developer DNA Complete
              </Badge>
              <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white md:text-4xl">
                @{profile.login}
              </h1>
              <p className="mt-1 text-lg text-cyan-200">{dna.developerType}</p>
              <p className="mt-2 max-w-xl text-sm text-slate-300">
                {dna.developerTypeReason}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-400">
                <span>{formatNumber(profile.followers)} followers</span>
                <span>·</span>
                <span>{formatNumber(profile.publicRepos)} repos</span>
                <span>·</span>
                <span>{formatNumber(profile.totalStars)} stars</span>
                {profile.location ? (
                  <>
                    <span>·</span>
                    <span>{profile.location}</span>
                  </>
                ) : null}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="secondary">
              <Link href={`/wrapped/${profile.login}`}>GitHub Wrapped</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={`/compare?a=${profile.login}`}>Compare</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={profile.url} target="_blank" rel="noreferrer">
                View GitHub
              </a>
            </Button>
          </div>
        </div>
      </motion.section>

      <Card>
        <CardHeader>
          <CardTitle>AI Summary</CardTitle>
          <CardDescription>Your Developer DNA in one paragraph</CardDescription>
        </CardHeader>
        <p className="text-base leading-relaxed text-slate-200">{dna.aiSummary}</p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <PowerGauge powerLevel={dna.powerLevel} />
        <LanguageDonut languages={dna.languages} />
      </div>

      <ContributionHeatmap
        contributions={profile.contributions}
        schedule={dna.codingSchedule}
        reason={dna.codingScheduleReason}
      />

      <ScorePanels report={report} />
      <AchievementsGrid achievements={dna.achievements} />
      <FunStatsGrid stats={dna.funStats} />
      <ExtrasPanel report={report} />
      <ShareCard report={report} />
    </div>
  );
}
