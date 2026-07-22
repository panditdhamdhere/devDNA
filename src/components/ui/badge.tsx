import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center glass-chip px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]",
        className,
      )}
      {...props}
    />
  );
}
