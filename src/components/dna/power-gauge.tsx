"use client";

import { motion } from "framer-motion";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function PowerGauge({ powerLevel }: { powerLevel: number }) {
  const pct = (powerLevel / 9999) * 100;
  const angle = -90 + (pct / 100) * 180;

  return (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_55%)]" />
      <CardHeader>
        <CardTitle>Developer Power Level</CardTitle>
        <CardDescription>Over 9000? Close enough.</CardDescription>
      </CardHeader>
      <div className="relative mx-auto flex h-44 w-64 flex-col items-center justify-end">
        <svg viewBox="0 0 200 120" className="absolute inset-x-0 top-0 h-36 w-full">
          <path
            d="M20 100 A80 80 0 0 1 180 100"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <motion.path
            d="M20 100 A80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#powerGrad)"
            strokeWidth="14"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: pct / 100 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="powerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a3e635" />
            </linearGradient>
          </defs>
          <motion.line
            x1="100"
            y1="100"
            x2="100"
            y2="35"
            stroke="#f8fafc"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ originX: "100px", originY: "100px" }}
            initial={{ rotate: -90 }}
            animate={{ rotate: angle }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
        </svg>
        <div className="relative z-10 pb-2 text-center">
          <div className="font-[family-name:var(--font-display)] text-4xl font-bold text-white">
            <AnimatedNumber value={powerLevel} />
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
            / 9999
          </div>
        </div>
      </div>
    </Card>
  );
}
