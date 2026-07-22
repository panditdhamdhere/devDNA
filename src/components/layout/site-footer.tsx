"use client";

import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/layout/brand-logo";

export function SiteFooter() {
  const pathname = usePathname();
  const hide = pathname === "/" || pathname.startsWith("/dna/");

  if (hide) return null;

  return (
    <footer className="relative z-10 border-t border-[var(--line-soft)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-sm text-[var(--muted)] sm:flex-row sm:px-6">
        <BrandLogo compact />
        <p>Public GitHub data only · Not affiliated with GitHub</p>
      </div>
    </footer>
  );
}
