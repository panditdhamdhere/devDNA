"use client";

import { motion } from "framer-motion";
import type { DeveloperDnaReport } from "@/lib/types";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AnimatedNumber } from "@/components/ui/animated-number";

export function ExtrasPanel({ report }: { report: DeveloperDnaReport }) {
  const { dna } = report;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Coding Horoscope</CardTitle>
          <CardDescription>Scientifically unverifiable. Emotionally accurate.</CardDescription>
        </CardHeader>
        <p className="text-sm leading-relaxed text-slate-200">{dna.codingHoroscope}</p>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Developer Alignment</CardTitle>
          <CardDescription>{dna.alignment.label}</CardDescription>
        </CardHeader>
        <div className="relative mx-auto aspect-square w-56 rounded-2xl border border-white/10 bg-white/5">
          <div className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-white/15" />
          <div className="absolute left-2 top-2 text-[10px] text-slate-400">Order</div>
          <div className="absolute right-2 top-2 text-[10px] text-slate-400">Docs+</div>
          <div className="absolute bottom-2 left-2 text-[10px] text-slate-400">Chaos</div>
          <div className="absolute bottom-2 right-2 text-[10px] text-slate-400">Entropy</div>
          <motion.div
            className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-300 shadow-[0_0_20px_rgba(163,230,53,0.8)]"
            initial={{ left: "50%", top: "50%" }}
            animate={{
              left: `${50 + dna.alignment.x / 2}%`,
              top: `${50 - dna.alignment.y / 2}%`,
            }}
            transition={{ duration: 1.1 }}
          />
        </div>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Open Source Impact</CardTitle>
        </CardHeader>
        <div className="mb-2 font-[family-name:var(--font-display)] text-3xl text-cyan-300">
          <AnimatedNumber value={dna.openSourceImpact} />
        </div>
        <Progress value={dna.openSourceImpact} />
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Burnout Risk / Touch Grass</CardTitle>
          <CardDescription>Humorous telemetry only. Please hydrate.</CardDescription>
        </CardHeader>
        <div className="space-y-3">
          <div>
            <div className="mb-1 flex justify-between text-xs text-slate-400">
              <span>Burnout Risk</span>
              <span>{dna.burnoutRisk}%</span>
            </div>
            <Progress
              value={dna.burnoutRisk}
              indicatorClassName="from-rose-400 to-amber-300"
            />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-xs text-slate-400">
              <span>Touch Grass Score</span>
              <span>{dna.touchGrassScore}%</span>
            </div>
            <Progress value={dna.touchGrassScore} />
          </div>
        </div>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Rubber Duck Compatibility</CardTitle>
        </CardHeader>
        <div className="font-[family-name:var(--font-display)] text-3xl text-white">
          <AnimatedNumber value={dna.rubberDuckCompatibility} />%
        </div>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>CTO Likelihood & Startup Valuation</CardTitle>
        </CardHeader>
        <p className="text-sm text-slate-300">
          Chance of becoming a CTO:{" "}
          <span className="font-semibold text-lime-300">{dna.ctoLikelihood}%</span>
        </p>
        <p className="mt-2 text-sm text-slate-300">
          Most likely startup valuation:{" "}
          <span className="font-semibold text-amber-300">{dna.startupValuation}</span>
        </p>
      </Card>
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Repository Personalities</CardTitle>
          <CardDescription>If your repos were NPCs</CardDescription>
        </CardHeader>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dna.repoPersonalities.map((repo) => (
            <div
              key={repo.name}
              className="rounded-2xl border border-white/10 bg-black/20 p-3"
            >
              <div className="truncate font-mono text-sm text-cyan-200">
                {repo.name}
              </div>
              <div className="mt-1 font-semibold text-white">{repo.personality}</div>
              <p className="mt-1 text-xs text-slate-400">{repo.vibe}</p>
            </div>
          ))}
        </div>
      </Card>
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Language Evolution Timeline</CardTitle>
        </CardHeader>
        <div className="space-y-4">
          {dna.languageTimeline.map((year) => (
            <div key={year.year}>
              <div className="mb-2 text-sm font-semibold text-slate-200">
                {year.year}
              </div>
              <div className="flex flex-wrap gap-2">
                {year.languages.map((lang) => (
                  <span
                    key={`${year.year}-${lang.name}`}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200"
                    style={{
                      background: `${lang.color}22`,
                      borderColor: `${lang.color}55`,
                    }}
                  >
                    {lang.name} {lang.percent}%
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
