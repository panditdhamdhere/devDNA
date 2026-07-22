import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { generateDeveloperDna } from "@/lib/dna/generate";
import { GitHubUserNotFoundError } from "@/lib/github/client";
import { formatNumber, safeUsername } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tag, TagList } from "@/components/ui/tag";
import { Progress } from "@/components/ui/progress";

type Props = { params: Promise<{ username: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const cleaned = safeUsername(username);
  return {
    title: `@${cleaned} Genome Snapshot`,
    description: `Developer genome snapshot for GitHub user @${cleaned}`,
  };
}

export default async function GenomePage({ params }: Props) {
  const { username } = await params;
  const cleaned = safeUsername(decodeURIComponent(username));

  try {
    const report = await generateDeveloperDna(cleaned);
    const { profile, dna } = report;

    const metrics = [
      { label: "Consistency", value: dna.consistencyScore },
      { label: "Testing", value: dna.testingScore },
      { label: "Documentation", value: dna.documentationScore },
      { label: "Commit craft", value: dna.commitMessageScore },
      { label: "Open source", value: dna.openSourceImpact },
    ];

    return (
      <div className="mx-auto w-full max-w-2xl space-y-8 px-4 py-12 sm:px-6">
        <div className="flex items-start gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatarUrl}
            alt=""
            width={72}
            height={72}
            className="h-18 w-18 rounded-full ring-1 ring-[var(--line-soft)]"
          />
          <div className="min-w-0 flex-1">
            <p className="section-label">Genome snapshot</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--fg)]">
              @{profile.login}
            </h1>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Power{" "}
              <span className="font-mono text-[var(--signal)]">
                {dna.powerLevel}
              </span>{" "}
              · {formatNumber(profile.totalContributions)} contributions · streak{" "}
              {dna.longestStreak}d
            </p>
            <TagList className="mt-3">
              <Tag tone="signal">{dna.developerType}</Tag>
              <Tag tone="muted">{dna.codingSchedule}</Tag>
              <Tag tone="accent">{dna.chaosLevel}</Tag>
              <Tag>{dna.engineeringStyle}</Tag>
              {dna.primaryLanguage ? (
                <Tag dot={dna.primaryLanguage.color}>
                  {dna.primaryLanguage.name} {dna.primaryLanguage.percent}%
                </Tag>
              ) : null}
            </TagList>
          </div>
        </div>

        <article className="border-t border-[var(--line-soft)] pt-6">
          <p className="section-label mb-2">Readout</p>
          <p className="text-sm leading-relaxed text-[var(--muted)]">
            {dna.aiSummary}
          </p>
        </article>

        <article className="border-t border-[var(--line-soft)] pt-6">
          <p className="section-label mb-4">Core metrics</p>
          <div className="space-y-3">
            {metrics.map((m) => (
              <div key={m.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-[var(--muted)]">{m.label}</span>
                  <span className="font-mono tabular-nums text-[var(--fg)]">
                    {m.value}
                  </span>
                </div>
                <Progress value={m.value} className="h-1.5" />
              </div>
            ))}
          </div>
        </article>

        {dna.languages.length > 0 ? (
          <article className="border-t border-[var(--line-soft)] pt-6">
            <p className="section-label mb-3">Languages</p>
            <div className="mb-3 flex h-2 overflow-hidden rounded-full bg-white/5">
              {dna.languages.slice(0, 6).map((lang) => (
                <span
                  key={lang.name}
                  className="h-full"
                  style={{
                    background: lang.color,
                    width: `${Math.max(lang.percent, 1)}%`,
                  }}
                  title={`${lang.name} ${lang.percent}%`}
                />
              ))}
            </div>
            <TagList>
              {dna.languages.slice(0, 6).map((lang) => (
                <Tag key={lang.name} dot={lang.color}>
                  {lang.name} {lang.percent}%
                </Tag>
              ))}
            </TagList>
          </article>
        ) : null}

        <article className="border-t border-[var(--line-soft)] pt-6">
          <p className="section-label mb-3">Achievements</p>
          <TagList>
            {dna.achievements.slice(0, 10).map((a) => (
              <Tag key={a.id}>
                {a.icon} {a.name}
              </Tag>
            ))}
          </TagList>
        </article>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild>
            <Link href={`/dna/${profile.login}`}>Full DNA report</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href={`/compare?a=${profile.login}`}>Compare</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Analyze another</Link>
          </Button>
        </div>
      </div>
    );
  } catch (error) {
    if (error instanceof GitHubUserNotFoundError) notFound();
    throw error;
  }
}
