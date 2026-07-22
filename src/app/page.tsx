import Link from "next/link";
import { AnalyzeForm } from "@/components/home/analyze-form";
import { RecentAnalyses } from "@/components/home/recent-analyses";
import { DnaHelix } from "@/components/layout/dna-helix";
import { Tag, TagList } from "@/components/ui/tag";

export default function HomePage() {
  return (
    <div className="relative flex h-full min-h-0 flex-col overflow-hidden">
      <DnaHelix />
      <section className="relative z-10 flex min-h-0 flex-1 flex-col justify-center px-4 sm:px-6">
        <div className="mx-auto w-full max-w-6xl">
          <TagList className="mb-4">
            <Tag tone="signal">open source</Tag>
            <Tag tone="muted">github</Tag>
            <Tag tone="accent">developer genome</Tag>
          </TagList>

          <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.04em] text-[var(--fg)] sm:text-6xl md:text-7xl">
            Dev<span className="text-[var(--signal)]">DNA</span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Sequence any public GitHub profile into a shareable engineering
            identity.
          </p>

          <div className="mt-8 max-w-xl">
            <AnalyzeForm />
          </div>

          <RecentAnalyses />

          <p className="mt-4 text-sm text-[var(--muted)]">
            No login. Try{" "}
            <Link
              href="/dna/octocat"
              className="text-[var(--signal)] underline-offset-4 hover:underline"
            >
              octocat
            </Link>
            ,{" "}
            <Link
              href="/dna/vercel"
              className="text-[var(--signal)] underline-offset-4 hover:underline"
            >
              vercel
            </Link>
            , or{" "}
            <Link
              href="/compare"
              className="text-[var(--signal)] underline-offset-4 hover:underline"
            >
              compare two developers
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="relative z-10 shrink-0 border-t border-[var(--line-soft)] bg-[color-mix(in_oklab,var(--bg)_55%,transparent)] backdrop-blur-md">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-5 sm:px-6 md:grid-cols-3 md:gap-8 md:py-6">
          {[
            {
              step: "01",
              title: "Fetch",
              body: "Profile, repos, languages, topics, commits, contributions.",
            },
            {
              step: "02",
              title: "Sequence",
              body: "Craft, consistency, tests, docs, chaos, and power level.",
            },
            {
              step: "03",
              title: "Share",
              body: "PNG identity card, Genome snapshot, or head-to-head compare.",
            },
          ].map((item) => (
            <div key={item.step} className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs text-[var(--signal)]">
                  {item.step}
                </span>
                <h2 className="text-sm font-semibold text-[var(--fg)]">
                  {item.title}
                </h2>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:text-[13px]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
