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

function MobileSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-[var(--line-soft)] py-5">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function ProfileHeader({ report }: { report: DeveloperDnaReport }) {
  const { profile, dna } = report;
  return (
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
          </TagList>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <Button asChild variant="secondary" size="sm">
            <Link href={`/genome/${profile.login}`}>Genome</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <Link href={`/compare?a=${profile.login}`}>Compare</Link>
          </Button>
        </div>
      </div>
      <p className="mt-2 line-clamp-2 text-xs text-[var(--muted)] sm:text-sm">
        {dna.aiSummary}
      </p>
    </motion.header>
  );
}

export function DnaDashboard({ report }: { report: DeveloperDnaReport }) {
  const { profile, dna } = report;

  return (
    <div className="mx-auto flex h-full w-full max-w-6xl flex-col overflow-hidden px-3 py-3 sm:px-4">
      <CompletionConfetti fire />

      {/* —— Mobile: short scrollable sections —— */}
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:hidden">
        <ProfileHeader report={report} />
        <div className="mt-2 pb-6">
          <MobileSection title="Languages">
            <LanguageDonut languages={dna.languages} />
          </MobileSection>
          <MobileSection title="Activity">
            <ContributionHeatmap
              contributions={profile.contributions}
              schedule={dna.codingSchedule}
              reason={dna.codingScheduleReason}
            />
          </MobileSection>
          <MobileSection title="Scores">
            <ScorePanels report={report} compact />
          </MobileSection>
          <MobileSection title="Achievements">
            <AchievementsGrid achievements={dna.achievements} compact />
          </MobileSection>
          <MobileSection title="Fun stats">
            <FunStatsGrid stats={dna.funStats} compact />
          </MobileSection>
          <MobileSection title="More">
            <ExtrasPanel report={report} compact />
          </MobileSection>
          <MobileSection title="Share">
            <ShareCard report={report} compact />
          </MobileSection>
        </div>
      </div>

      {/* —— Desktop: one-screen grid —— */}
      <div className="hidden h-full min-h-0 flex-col gap-3 overflow-hidden lg:flex">
        <ProfileHeader report={report} />
        <div className="grid min-h-0 flex-1 grid-cols-12 grid-rows-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.95fr)] gap-3 overflow-hidden">
          <Panel title="Languages" className="col-span-4">
            <LanguageDonut languages={dna.languages} />
          </Panel>
          <Panel title="Activity" className="col-span-8">
            <ContributionHeatmap
              contributions={profile.contributions}
              schedule={dna.codingSchedule}
              reason={dna.codingScheduleReason}
            />
          </Panel>
          <Panel title="Scores" className="col-span-4 row-span-2">
            <ScorePanels report={report} compact />
          </Panel>
          <Panel title="Achievements" className="col-span-4">
            <AchievementsGrid achievements={dna.achievements} compact />
          </Panel>
          <Panel title="Fun stats" className="col-span-4">
            <FunStatsGrid stats={dna.funStats} compact />
          </Panel>
          <Panel title="More" className="col-span-4">
            <ExtrasPanel report={report} compact />
          </Panel>
          <Panel title="Share" className="col-span-4" scroll={false}>
            <ShareCard report={report} compact />
          </Panel>
        </div>
      </div>
    </div>
  );
}
