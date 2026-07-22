import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { generateDeveloperDna } from "@/lib/dna/generate";
import { GitHubUserNotFoundError } from "@/lib/github/client";
import { formatNumber, safeUsername } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Props = { params: Promise<{ username: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  return {
    title: `@${safeUsername(username)} GitHub Wrapped`,
    description: `Year-in-review style GitHub Wrapped for @${safeUsername(username)}`,
  };
}

export default async function WrappedPage({ params }: Props) {
  const { username } = await params;
  const cleaned = safeUsername(decodeURIComponent(username));

  try {
    const report = await generateDeveloperDna(cleaned);
    const { profile, dna } = report;
    const year = new Date().getFullYear();

    return (
      <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-12">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            GitHub Wrapped · {year}
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold text-white">
            @{profile.login}
          </h1>
          <p className="mt-2 text-slate-300">Your year-in-review energy, distilled.</p>
        </div>

        <div className="grid gap-4">
          <Card className="bg-gradient-to-br from-cyan-500/20 to-transparent">
            <CardHeader>
              <CardTitle>You were a {dna.developerType}</CardTitle>
              <CardDescription>{dna.developerTypeReason}</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{formatNumber(profile.totalContributions)} contributions</CardTitle>
              <CardDescription>
                Longest streak {dna.longestStreak} days · {dna.codingSchedule}
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>
                Top language: {dna.primaryLanguage?.name ?? "Mysterious"}
              </CardTitle>
              <CardDescription>
                {dna.primaryLanguage
                  ? `${dna.primaryLanguage.percent}% of measured bytes`
                  : "No language data available"}
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Chaos verdict: {dna.chaosLevel}</CardTitle>
              <CardDescription>{dna.aiSummary}</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Top achievements</CardTitle>
            </CardHeader>
            <ul className="space-y-2 text-sm text-slate-200">
              {dna.achievements.slice(0, 5).map((a) => (
                <li key={a.id}>
                  {a.icon} {a.name} — {a.description}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="flex justify-center gap-3">
          <Button asChild>
            <Link href={`/dna/${profile.login}`}>Full DNA Report</Link>
          </Button>
          <Button asChild variant="secondary">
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
