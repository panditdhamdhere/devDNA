"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GlobalError({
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
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#041018] px-4 text-center text-white">
        <h1 className="text-3xl font-bold">Something went wrong</h1>
        <p className="mt-3 max-w-md text-slate-300">
          The DNA sequencer hit an unexpected exception. You can retry or head home.
        </p>
        <div className="mt-6 flex gap-3">
          <Button onClick={reset}>Try again</Button>
          <Button asChild variant="secondary">
            <Link href="/">Home</Link>
          </Button>
        </div>
      </body>
    </html>
  );
}
