import { Suspense } from "react";
import type { Metadata } from "next";
import { ComparePageInner } from "@/components/compare/compare-client";

export const metadata: Metadata = {
  title: "Compare Developers",
  description: "Who would survive production? Compare two GitHub Developer DNA reports.",
};

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-20 text-center text-slate-300">
          Loading compare arena…
        </div>
      }
    >
      <ComparePageInner />
    </Suspense>
  );
}
