"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

function Particle({ delay, x, size }: { delay: number; x: number; size: number }) {
  return (
    <motion.span
      className="pointer-events-none absolute rounded-full bg-cyan-300/40"
      style={{ left: `${x}%`, width: size, height: size }}
      initial={{ y: "110vh", opacity: 0 }}
      animate={{ y: "-10vh", opacity: [0, 0.7, 0] }}
      transition={{
        duration: 12 + delay * 2,
        repeat: Infinity,
        delay,
        ease: "linear",
      }}
    />
  );
}

export function ParticleField() {
  const [ready, setReady] = useState(false);
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        delay: (i % 9) * 0.7,
        x: (i * 17 + 11) % 100,
        size: 2 + (i % 4),
      })),
    [],
  );

  useEffect(() => setReady(true), []);
  if (!ready) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {particles.map((p) => (
        <Particle key={p.id} {...p} />
      ))}
    </div>
  );
}
