import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generateDeveloperDna } from "@/lib/dna/generate";
import {
  GitHubApiError,
  GitHubRateLimitError,
  GitHubUserNotFoundError,
} from "@/lib/github/client";
import { DnaDashboard } from "@/components/dna/dna-dashboard";
import { Button } from "@/components/ui/button";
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

function ErrorState({ title, message }: { title: string; message: string }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col px-4 py-24 sm:px-6">
      <p className="section-label mb-3">Error</p>
      <h1 className="display text-3xl font-semibold text-[var(--fg)]">{title}</h1>
      <p className="mt-3 text-[var(--muted)]">{message}</p>
      <div className="mt-8 flex gap-3">
        <Button asChild>
          <Link href=".">Retry</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/">Home</Link>
        </Button>
      </div>
    </div>
  );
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
        <ErrorState
          title="GitHub rate limit hit"
          message="Add a valid GITHUB_TOKEN in .env.local, restart npm run dev, then try again."
        />
      );
    }
    if (error instanceof GitHubApiError) {
      return <ErrorState title="Analysis failed" message={error.message} />;
    }
    throw error;
  }
}
