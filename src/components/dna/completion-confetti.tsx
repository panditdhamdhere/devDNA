"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export function CompletionConfetti({ fire }: { fire: boolean }) {
  useEffect(() => {
    if (!fire) return;
    const end = Date.now() + 900;
    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ["#22d3ee", "#a3e635", "#f472b6", "#fbbf24"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ["#22d3ee", "#a3e635", "#f472b6", "#fbbf24"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, [fire]);

  return null;
}
