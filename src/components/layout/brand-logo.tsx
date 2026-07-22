import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      className={cn("h-8 w-8", className)}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="9"
        className="fill-[color-mix(in_oklab,var(--signal)_14%,transparent)] stroke-[var(--signal)]"
        strokeWidth="1.25"
      />
      <path
        d="M11 6c4 3.2 4 5.8 0 9s-4 5.8 0 11"
        className="stroke-[var(--signal)]"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M21 6c-4 3.2-4 5.8 0 9s4 5.8 0 11"
        className="stroke-[var(--accent)]"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="11" cy="10.5" r="1.4" className="fill-[var(--signal)]" />
      <circle cx="21" cy="10.5" r="1.4" className="fill-[var(--accent)]" />
      <circle cx="11" cy="15.5" r="1.4" className="fill-[var(--accent)]" />
      <circle cx="21" cy="15.5" r="1.4" className="fill-[var(--signal)]" />
      <circle cx="11" cy="21.5" r="1.4" className="fill-[var(--signal)]" />
      <circle cx="21" cy="21.5" r="1.4" className="fill-[var(--accent)]" />
      <path
        d="M12.4 10.5h7.2M12.4 15.5h7.2M12.4 21.5h7.2"
        className="stroke-[var(--fg)]"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
    </svg>
  );
}

export function BrandLogo({
  href = "/",
  compact = false,
}: {
  href?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-2.5 text-[var(--fg)]"
    >
      <span className="relative transition-transform duration-300 group-hover:scale-[1.04]">
        <BrandMark />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-semibold tracking-[-0.03em]">
          Dev<span className="text-[var(--signal)]">DNA</span>
        </span>
        {!compact ? (
          <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--muted)]">
            developer genome
          </span>
        ) : null}
      </span>
    </Link>
  );
}
