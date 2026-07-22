"use client";

import { usePathname } from "next/navigation";

/** Locks home + DNA report to the viewport (no document scroll). */
export function ViewportLock({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lock = pathname === "/" || pathname.startsWith("/dna/");

  if (!lock) return <>{children}</>;

  return (
    <div className="h-[calc(100svh-3.5rem)] overflow-hidden">{children}</div>
  );
}
