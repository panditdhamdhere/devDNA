import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { generateDeveloperDna } from "@/lib/dna/generate";
import {
  GitHubRateLimitError,
  GitHubUserNotFoundError,
} from "@/lib/github/client";
import { DnaDashboard } from "@/components/dna/dna-dashboard";
import { safeUsername } from "@/lib/utils";

type Props = { params: Promise<{ username: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const cleaned = safeUsername(username);
  return {
    title: `@${cleaned} Developer DNA`,
    description: `Developer DNA report for GitHub user @${cleaned}`,
  };
}

export default async function DnaPage({ params }: Props) {
  const { username } = await params;
  const cleaned = safeUsername(decodeURIComponent(username));

  try {
    const report = await generateDeveloperDna(cleaned);
    return <DnaDashboard report={report} />;
  } catch (error) {
    if (error instanceof GitHubUserNotFoundError) notFound();
    if (error instanceof GitHubRateLimitError) {
      return (
        <div className="mx-auto max-w-xl px-4 py-20 text-center">
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white">
            GitHub rate limit hit
          </h1>
          <p className="mt-3 text-slate-300">
            Add a <code className="text-cyan-300">GITHUB_TOKEN</code> environment
            variable for higher limits, then try again.
          </p>
        </div>
      );
    }
    throw error;
  }
}
