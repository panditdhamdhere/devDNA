import type { Metadata } from "next";
import { safeUsername } from "@/lib/utils";
import { DnaReportClient } from "@/components/dna/dna-report-client";

type Props = { params: Promise<{ username: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const cleaned = safeUsername(username);
  const title = `@${cleaned} Developer DNA`;
  const description = `Developer genome report for GitHub user @${cleaned} — power level, languages, chaos index, and more.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "DevDNA",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function DnaPage({ params }: Props) {
  const { username } = await params;
  const cleaned = safeUsername(decodeURIComponent(username));
  return <DnaReportClient username={cleaned} />;
}
