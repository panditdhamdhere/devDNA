"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { compareDnaAction } from "@/lib/actions";
import type { CompareResult } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { AnimatedNumber } from "@/components/ui/animated-number";

export function CompareClient({
  initialA = "",
  initialB = "",
}: {
  initialA?: string;
  initialB?: string;
}) {
  const router = useRouter();
  const [userA, setUserA] = useState(initialA);
  const [userB, setUserB] = useState(initialB);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompareResult | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const res = await compareDnaAction(userA, userB);
    setPending(false);
    if (!res.ok) {
      setError(res.error);
      setResult(null);
      return;
    }
    setResult(res.data);
    router.replace(
      `/compare?a=${encodeURIComponent(res.data.userA.profile.login)}&b=${encodeURIComponent(res.data.userB.profile.login)}`,
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-12 px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <p className="section-label mb-3">Production survival</p>
        <h1 className="display text-4xl font-semibold tracking-tight text-[var(--fg)] md:text-5xl">
          Who survives production?
        </h1>
        <p className="mt-4 text-[var(--muted)]">
          Compare two public GitHub genomes across power, consistency, testing, and craft.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="grid gap-3 border-y border-[var(--line-soft)] py-4 md:grid-cols-[1fr_auto_1fr_auto] md:items-center"
      >
        <Input
          placeholder="Developer A"
          value={userA}
          onChange={(e) => setUserA(e.target.value)}
          disabled={pending}
        />
        <div className="hidden text-center font-mono text-xs text-[var(--muted)] md:block">
          VS
        </div>
        <Input
          placeholder="Developer B"
          value={userB}
          onChange={(e) => setUserB(e.target.value)}
          disabled={pending}
        />
        <Button type="submit" disabled={pending} size="lg">
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Comparing…
            </>
          ) : (
            <>
              Compare
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </form>

      {error ? (
        <p className="text-rose-400" role="alert">
          {error}
        </p>
      ) : null}

      {result ? (
        <div className="space-y-10">
          <div className="border-t border-[var(--line-soft)] pt-10">
            <p className="section-label mb-2">Winner</p>
            <h2 className="display text-3xl font-semibold text-[var(--fg)]">
              @{result.winner.username}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
              {result.winner.reason}
            </p>
            <div className="mt-8 flex items-center justify-start gap-10">
              <ScorePill
                login={result.userA.profile.login}
                avatar={result.userA.profile.avatarUrl}
                score={result.winner.scoreA}
              />
              <span className="font-mono text-xs text-[var(--muted)]">vs</span>
              <ScorePill
                login={result.userB.profile.login}
                avatar={result.userB.profile.avatarUrl}
                score={result.winner.scoreB}
              />
            </div>
          </div>

          <div className="space-y-6">
            {result.categories.map((cat) => (
              <div key={cat.name} className="border-t border-[var(--line)] pt-5">
                <div className="mb-3 flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-[var(--fg)]">{cat.name}</span>
                  <span className="font-mono text-xs text-[var(--muted)]">
                    {cat.a} — {cat.b}
                    {cat.winner !== "tie" ? ` · @${cat.winner}` : " · Tie"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Progress value={Math.min(100, cat.a)} />
                  <Progress
                    value={Math.min(100, cat.b)}
                    indicatorClassName="!bg-[var(--accent)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ScorePill({
  login,
  avatar,
  score,
}: {
  login: string;
  avatar: string;
  score: number;
}) {
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatar}
        alt=""
        className="h-14 w-14 rounded-xl ring-1 ring-[var(--line)]"
      />
      <div>
        <div className="text-sm font-medium text-[var(--fg)]">@{login}</div>
        <div className="font-mono text-2xl tabular-nums text-[var(--signal)]">
          <AnimatedNumber value={score} />
        </div>
      </div>
    </div>
  );
}

export function ComparePageInner() {
  const search = useSearchParams();
  return (
    <CompareClient
      initialA={search.get("a") ?? ""}
      initialB={search.get("b") ?? ""}
    />
  );
}
