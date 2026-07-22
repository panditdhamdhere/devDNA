"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { DeveloperDnaReport } from "@/lib/types";
import { DnaDashboard } from "@/components/dna/dna-dashboard";
import { StagedDnaLoading } from "@/components/dna/staged-loading";
import { Button } from "@/components/ui/button";
import { rememberAnalysis } from "@/lib/recent-analyses";

export function DnaReportClient({ username }: { username: string }) {
  const [report, setReport] = useState<DeveloperDnaReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setReport(null);
    setError(null);

    async function run() {
      try {
        const res = await fetch(
          `/api/analyze?username=${encodeURIComponent(username)}`,
          { cache: "no-store" },
        );
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Failed to analyze profile.");
        }
        if (cancelled) return;
        setReport(data as DeveloperDnaReport);
        rememberAnalysis({
          login: data.profile.login,
          avatarUrl: data.profile.avatarUrl,
          developerType: data.dna.developerType,
          powerLevel: data.dna.powerLevel,
        });
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Analysis failed.");
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [username]);

  if (error) {
    return (
      <div className="mx-auto flex max-w-xl flex-col px-4 py-24 sm:px-6">
        <p className="section-label mb-3">Error</p>
        <h1 className="text-3xl font-semibold text-[var(--fg)]">
          Analysis failed
        </h1>
        <p className="mt-3 text-[var(--muted)]">{error}</p>
        <div className="mt-8 flex gap-3">
          <Button onClick={() => window.location.reload()}>Retry</Button>
          <Button asChild variant="secondary">
            <Link href="/">Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!report) {
    return <StagedDnaLoading username={username} />;
  }

  return <DnaDashboard report={report} />;
}
