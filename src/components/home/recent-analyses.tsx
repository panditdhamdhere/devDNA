"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  clearRecentAnalyses,
  getRecentAnalyses,
  type RecentAnalysis,
} from "@/lib/recent-analyses";
import { formatNumber } from "@/lib/utils";

export function RecentAnalyses() {
  const [items, setItems] = useState<RecentAnalysis[]>([]);

  useEffect(() => {
    setItems(getRecentAnalyses());
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="mt-6 max-w-xl">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
          Recent
        </p>
        <button
          type="button"
          className="text-xs text-[var(--muted)] underline-offset-2 hover:text-[var(--fg)] hover:underline"
          onClick={() => {
            clearRecentAnalyses();
            setItems([]);
          }}
        >
          Clear
        </button>
      </div>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.login}>
            <Link
              href={`/dna/${encodeURIComponent(item.login)}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line-soft)] bg-[var(--panel)]/50 py-1 pl-1 pr-3 text-sm transition-colors hover:border-[var(--signal)]/40 hover:bg-[var(--panel)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.avatarUrl}
                alt=""
                width={22}
                height={22}
                className="h-[22px] w-[22px] rounded-full"
              />
              <span className="font-medium text-[var(--fg)]">@{item.login}</span>
              <span className="hidden font-mono text-[10px] text-[var(--muted)] sm:inline">
                {formatNumber(item.powerLevel)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
