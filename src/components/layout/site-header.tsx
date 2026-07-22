import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line-soft)] bg-[color-mix(in_oklab,var(--bg)_72%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <BrandLogo />

        <nav className="flex items-center gap-0.5">
          <Link
            href="/compare"
            className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-white/8 hover:text-[var(--fg)]"
          >
            Compare
          </Link>
          <Link
            href="/genome/octocat"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-white/8 hover:text-[var(--fg)] sm:inline"
          >
            Genome
          </Link>
          <div className="mx-1 hidden h-4 w-px bg-[var(--line-soft)] sm:block" />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
