import Link from "next/link";
import { AnalyzeForm } from "@/components/home/analyze-form";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <div>
      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col items-center justify-center px-4 py-16 text-center">
        <Badge className="mb-6 bg-cyan-400/15 text-cyan-200">
          Spotify Wrapped × Steam Profile × GitHub
        </Badge>
        <h1 className="font-[family-name:var(--font-display)] text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-7xl">
          DevDNA
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300 md:text-xl">
          Analyze any public GitHub profile and unlock a fun, shareable Developer DNA
          report — type, chaos, coffee, and power level included.
        </p>
        <div className="mt-10 w-full">
          <AnalyzeForm />
        </div>
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          No login required. Try{" "}
          <Link href="/dna/vercel" className="text-cyan-700 underline-offset-4 hover:underline dark:text-cyan-300">
            vercel
          </Link>
          ,{" "}
          <Link href="/dna/torvalds" className="text-cyan-700 underline-offset-4 hover:underline dark:text-cyan-300">
            torvalds
          </Link>
          , or{" "}
          <Link href="/compare" className="text-cyan-700 underline-offset-4 hover:underline dark:text-cyan-300">
            compare two devs
          </Link>
          .
        </p>
      </section>

      <section id="how-it-works" className="mx-auto w-full max-w-6xl px-4 pb-20">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-slate-900 dark:text-white">
          How it works
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
          One username. A full genome of your public engineering vibe.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Fetch",
              body: "We pull your profile, repos, languages, topics, commits, and contribution calendar via the GitHub GraphQL API.",
            },
            {
              title: "Generate DNA",
              body: "Scores for commit quality, testing, docs, AI usage, chaos, schedule, achievements, and power level are computed live.",
            },
            {
              title: "Share",
              body: "Export a PNG share card with QR code, or compare two developers in a production survival showdown.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
            >
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-cyan-700 dark:text-cyan-200">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
