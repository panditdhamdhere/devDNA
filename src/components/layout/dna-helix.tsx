"use client";

import { motion } from "framer-motion";

/** Full-bleed DNA helix used as the product's visual signature */
export function DnaHelix({ className = "" }: { className?: string }) {
  const pairs = Array.from({ length: 18 }, (_, i) => i);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <motion.svg
        viewBox="0 0 800 900"
        className="helix-drift absolute -right-[8%] top-[-6%] h-[120%] w-auto opacity-[0.55] dark:opacity-40"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      >
        <defs>
          <linearGradient id="strandA" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.15" />
            <stop offset="45%" stopColor="var(--signal)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="strandB" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.2" />
            <stop offset="50%" stopColor="var(--signal)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--signal)" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <path
          d="M280 40 C 420 90, 420 150, 280 200 S 140 310, 280 360 S 420 470, 280 520 S 140 630, 280 680 S 420 790, 280 860"
          fill="none"
          stroke="url(#strandA)"
          strokeWidth="3.5"
        />
        <path
          d="M520 40 C 380 90, 380 150, 520 200 S 660 310, 520 360 S 380 470, 520 520 S 660 630, 520 680 S 380 790, 520 860"
          fill="none"
          stroke="url(#strandB)"
          strokeWidth="3.5"
        />

        {pairs.map((i) => {
          const y = 70 + i * 44;
          const phase = (i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 8);
          const x1 = 400 - 110 + phase;
          const x2 = 400 + 110 + phase;
          return (
            <g key={i}>
              <line
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke="var(--signal)"
                strokeOpacity={0.22 + (i % 4) * 0.05}
                strokeWidth="1.5"
              />
              <circle cx={x1} cy={y} r="4.5" fill="var(--signal)" fillOpacity="0.75" />
              <circle cx={x2} cy={y} r="4.5" fill="var(--accent)" fillOpacity="0.7" />
            </g>
          );
        })}
      </motion.svg>

      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[var(--bg)] via-transparent to-transparent dark:from-[#07090b]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent dark:from-[#07090b]" />
    </div>
  );
}
