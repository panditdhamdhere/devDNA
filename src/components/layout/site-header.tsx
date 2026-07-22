import Link from "next/link";
import { Dna } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#061018]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-lime-400 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.35)]">
            <Dna className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
            DevDNA
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm text-slate-300">
          <Link
            href="/compare"
            className="rounded-lg px-3 py-2 hover:bg-white/10 hover:text-white"
          >
            Compare
          </Link>
          <Link
            href="/#how-it-works"
            className="hidden rounded-lg px-3 py-2 hover:bg-white/10 hover:text-white sm:inline"
          >
            How it works
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
