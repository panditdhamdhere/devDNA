"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

function friendlyMessage(raw: string | undefined) {
  if (!raw) return "We couldn't complete this Developer DNA report.";
  if (/<\/?html/i.test(raw) || /502 Bad Gateway/i.test(raw)) {
    return "GitHub briefly failed (bad gateway / timeout). Please retry in a few seconds.";
  }
  if (raw.length > 180) return `${raw.slice(0, 180)}…`;
  return raw;
}

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const message = useMemo(
    () => friendlyMessage(error.message),
    [error.message],
  );

  return (
    <div className="mx-auto flex max-w-lg flex-col px-4 py-24 sm:px-6">
      <p className="section-label mb-3">Error</p>
      <h1 className="display text-3xl font-semibold text-[var(--fg)]">
        Analysis failed
      </h1>
      <p className="mt-3 text-[var(--muted)]">{message}</p>
      <div className="mt-8 flex gap-3">
        <Button onClick={reset}>Retry</Button>
        <Button asChild variant="secondary">
          <Link href="/">Home</Link>
        </Button>
      </div>
    </div>
  );
}
