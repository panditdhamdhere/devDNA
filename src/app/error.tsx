"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white">
        Analysis failed
      </h1>
      <p className="mt-3 text-slate-300">
        {error.message || "We couldn't complete this Developer DNA report."}
      </p>
      <div className="mt-6 flex gap-3">
        <Button onClick={reset}>Retry</Button>
        <Button asChild variant="secondary">
          <Link href="/">Home</Link>
        </Button>
      </div>
    </div>
  );
}
