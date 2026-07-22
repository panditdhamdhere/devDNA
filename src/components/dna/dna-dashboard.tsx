"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { DeveloperDnaReport } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import { LanguageDonut } from "@/components/dna/language-donut";
import { ContributionHeatmap } from "@/components/dna/contribution-heatmap";
import { ScorePanels } from "@/components/dna/score-panels";
import { AchievementsGrid } from "@/components/dna/achievements-grid";
import { FunStatsGrid } from "@/components/dna/fun-stats";
import { ExtrasPanel } from "@/components/dna/extras-panel";
import { ShareCard } from "@/components/share/share-card";
import { CompletionConfetti } from "@/components/dna/completion-confetti";
import { Button } from "@/components/ui/button";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Tag, TagList } from "@/components/ui/tag";

function Panel({
  title,
  children,
  className = "",
  scroll = true,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  scroll?: boolean;
}) {
  return (
    <section
      className={`flex min-h-0 flex-col overflow-hidden rounded-xl border border-[var(--line-soft)] bg-[var(--panel)]/40 ${className}`}
    >
      <h2 className="shrink-0 border-b border-[var(--line-soft)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--muted)]">
        {title}
      </h2>
      <div
        className={`min-h-0 flex-1 p-3 ${
          scroll ? "overflow-y-auto" : "overflow-hidden"
        }`}
      >
        {children}
      </div>
    </section>
  );
}

export function DnaDashboard({ report }: { report: DeveloperDnaReport }) {
  const { profile, dna } = report;

  return (
    <div className="mx-auto flex h-full w-full max-w-6xl flex-col gap-3 overflow-hidden px-3 py-3 sm:px-4">
      <CompletionConfetti fire />

      {/* Top identity — one compact row */}
      <motion.header
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 rounded-xl border border-[var(--line-soft)] bg-[var(--panel)]/40 px-3 py-2.5 sm:px-4"
      >
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatarUrl}
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-full ring-1 ring-[var(--line-soft)]"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h1 className="truncate text-base font-semibold text-[var(--fg)] sm:text-lg">
                {profile.name ?? profile.login}
              </h1>
              <span className="text-sm text-[var(--muted)]">@{profile.login}</span>
              <span className="font-mono text-sm tabular-nums text-[var(--signal)]">
                <AnimatedNumber value={dna.powerLevel} />
                <span className="text-[var(--muted)]">/9999</span>
              </span>
              <span className="hidden text-xs text-[var(--muted)] sm:inline">
                · {formatNumber(profile.followers)} followers ·{" "}
                {formatNumber(profile.totalStars)} stars
              </span>
            </div>
            <TagList className="mt-1.5">
              <Tag tone="signal">{dna.developerType}</Tag>
              <Tag tone="muted">{dna.codingSchedule}</Tag>
              <Tag tone="accent">{dna.chaosLevel}</Tag>
              {dna.primaryLanguage ? (
                <Tag dot={dna.primaryLanguage.color}>
                  {dna.primaryLanguage.name}
                </Tag>
              ) : null}
              <Tag tone="signal">AI · {dna.aiUsageLevel}</Tag>
            </TagList>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <Button asChild variant="secondary" size="sm">
              <Link href={`/genome/${profile.login}`}>Genome</Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
              <Link href={`/compare?a=${profile.login}`}>Compare</Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
              <a href={profile.url} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </Button>
          </div>
        </div>
        <p className="mt-2 line-clamp-1 text-xs text-[var(--muted)] sm:line-clamp-2 sm:text-sm">
          {dna.aiSummary}
        </p>
      </motion.header>

      {/* Main grid — fills remaining viewport */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-y-auto lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.95fr)] lg:overflow-hidden">
        <Panel title="Languages" className="lg:col-span-4">
          <LanguageDonut languages={dna.languages} />
        </Panel>

        <Panel title="Activity" className="lg:col-span-8">
          <ContributionHeatmap
            contributions={profile.contributions}
            schedule={dna.codingSchedule}
            reason={dna.codingScheduleReason}
          />
        </Panel>

        <Panel title="Scores" className="lg:col-span-4 lg:row-span-2">
          <ScorePanels report={report} compact />
        </Panel>

        <Panel title="Achievements" className="lg:col-span-4">
          <AchievementsGrid achievements={dna.achievements} compact />
        </Panel>

        <Panel title="Fun stats" className="lg:col-span-4">
          <FunStatsGrid stats={dna.funStats} compact />
        </Panel>

        <Panel title="More" className="lg:col-span-4">
          <ExtrasPanel report={report} compact />
        </Panel>

        <Panel title="Share" className="lg:col-span-4" scroll={false}>
          <ShareCard report={report} compact />
        </Panel>
      </div>
    </div>
  );
}
