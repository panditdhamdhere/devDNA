"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const STAGES = [
  { id: "profile", label: "Fetching profile" },
  { id: "languages", label: "Reading languages" },
  { id: "scores", label: "Sequencing scores" },
  { id: "finalize", label: "Assembling genome" },
] as const;

export function StagedDnaLoading({ username }: { username?: string }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStage(1), 700),
      window.setTimeout(() => setStage(2), 1600),
      window.setTimeout(() => setStage(3), 2600),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="mx-auto flex h-full min-h-[60vh] w-full max-w-lg flex-col justify-center px-4 py-10 sm:px-6">
      <p className="section-label mb-3">Sequencing</p>
      <h1 className="text-2xl font-semibold tracking-tight text-[var(--fg)]">
        {username ? `@${username}` : "Developer DNA"}
      </h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Building your genome from public GitHub signals…
      </p>

      <ol className="mt-8 space-y-3">
        {STAGES.map((item, index) => {
          const done = index < stage;
          const active = index === stage;
          return (
            <li key={item.id} className="flex items-center gap-3">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-mono ${
                  done
                    ? "border-[var(--signal)] bg-[color-mix(in_oklab,var(--signal)_20%,transparent)] text-[var(--signal)]"
                    : active
                      ? "border-[var(--accent)] text-[var(--accent)]"
                      : "border-[var(--line-soft)] text-[var(--muted)]"
                }`}
              >
                {done ? "✓" : String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={`text-sm ${
                  active || done ? "text-[var(--fg)]" : "text-[var(--muted)]"
                }`}
              >
                {item.label}
              </span>
              {active ? (
                <motion.span
                  className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-[var(--signal)]"
          initial={{ width: "8%" }}
          animate={{ width: `${((stage + 1) / STAGES.length) * 100}%` }}
          transition={{ duration: 0.45 }}
        />
      </div>
    </div>
  );
}
