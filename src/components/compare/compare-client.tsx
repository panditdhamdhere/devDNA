"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Swords, Loader2 } from "lucide-react";
import { compareDnaAction } from "@/lib/actions";
import type { CompareResult } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-12">
      <div className="text-center">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold text-white md:text-5xl">
          Who would survive production?
        </h1>
        <p className="mt-3 text-slate-300">
          Compare two public GitHub profiles across power, consistency, testing, and chaos.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl md:grid-cols-[1fr_auto_1fr_auto] md:items-center"
      >
        <Input
          placeholder="Developer A"
          value={userA}
          onChange={(e) => setUserA(e.target.value)}
          disabled={pending}
        />
        <div className="hidden text-center text-slate-400 md:block">vs</div>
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
              Battling…
            </>
          ) : (
            <>
              <Swords className="h-4 w-4" />
              Compare
            </>
          )}
        </Button>
      </form>

      {error ? (
        <p className="text-center text-rose-300" role="alert">
          {error}
        </p>
      ) : null}

      {result ? (
        <div className="space-y-6">
          <Card className="text-center">
            <CardHeader>
              <CardTitle>Winner: @{result.winner.username}</CardTitle>
              <CardDescription>{result.winner.reason}</CardDescription>
            </CardHeader>
            <div className="flex items-center justify-center gap-8">
              <ScorePill
                login={result.userA.profile.login}
                avatar={result.userA.profile.avatarUrl}
                score={result.winner.scoreA}
              />
              <span className="text-slate-500">vs</span>
              <ScorePill
                login={result.userB.profile.login}
                avatar={result.userB.profile.avatarUrl}
                score={result.winner.scoreB}
              />
            </div>
          </Card>

          <div className="grid gap-3">
            {result.categories.map((cat) => (
              <Card key={cat.name}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold text-white">{cat.name}</span>
                  <span className="text-slate-400">
                    {cat.a} — {cat.b}
                    {cat.winner !== "tie" ? ` · @${cat.winner}` : " · Tie"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Progress value={Math.min(100, cat.a)} />
                  <Progress
                    value={Math.min(100, cat.b)}
                    indicatorClassName="from-fuchsia-400 to-amber-300"
                  />
                </div>
              </Card>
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
    <div className="flex flex-col items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={avatar} alt="" className="h-16 w-16 rounded-2xl border border-white/20" />
      <div className="font-semibold text-white">@{login}</div>
      <div className="text-2xl text-cyan-300">
        <AnimatedNumber value={score} />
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
