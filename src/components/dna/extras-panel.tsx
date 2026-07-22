"use client";

import type { DeveloperDnaReport } from "@/lib/types";
import { Progress } from "@/components/ui/progress";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Tag, TagList } from "@/components/ui/tag";

export function ExtrasPanel({
  report,
  compact = false,
}: {
  report: DeveloperDnaReport;
  compact?: boolean;
}) {
  const { dna } = report;

  if (compact) {
    return (
      <div className="space-y-3">
        <p className="line-clamp-3 text-xs leading-relaxed text-[var(--muted)]">
          {dna.codingHoroscope}
        </p>
        <TagList>
          <Tag tone="signal">{dna.alignment.label}</Tag>
          <Tag>
            OSS <span className="font-mono">{dna.openSourceImpact}</span>
          </Tag>
          <Tag tone="accent">
            Burnout <span className="font-mono">{dna.burnoutRisk}%</span>
          </Tag>
          <Tag>
            Grass <span className="font-mono">{dna.touchGrassScore}%</span>
          </Tag>
          <Tag>
            Duck <span className="font-mono">{dna.rubberDuckCompatibility}%</span>
          </Tag>
          <Tag tone="signal">
            CTO <span className="font-mono">{dna.ctoLikelihood}%</span>
          </Tag>
          <Tag tone="accent">{dna.startupValuation}</Tag>
        </TagList>
        <div className="space-y-1.5">
          <Progress value={dna.openSourceImpact} className="h-1" />
          <Progress
            value={dna.burnoutRisk}
            className="h-1"
            indicatorClassName="!bg-[var(--accent)]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <p className="text-sm leading-relaxed text-[var(--muted)]">
        {dna.codingHoroscope}
      </p>
      <TagList>
        <Tag tone="signal">{dna.alignment.label}</Tag>
        <Tag>
          OSS <span className="font-mono"><AnimatedNumber value={dna.openSourceImpact} /></span>
        </Tag>
        <Tag tone="accent">Burnout {dna.burnoutRisk}%</Tag>
        <Tag>Grass {dna.touchGrassScore}%</Tag>
        <Tag>Duck {dna.rubberDuckCompatibility}%</Tag>
        <Tag tone="signal">CTO {dna.ctoLikelihood}%</Tag>
        <Tag tone="accent">{dna.startupValuation}</Tag>
      </TagList>
    </div>
  );
}
