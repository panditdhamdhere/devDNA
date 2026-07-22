"use client";

import type { Achievement, Rarity } from "@/lib/types";
import { Tag, TagList } from "@/components/ui/tag";

const rarityTone: Record<Rarity, "default" | "signal" | "accent" | "muted"> = {
  common: "muted",
  uncommon: "default",
  rare: "signal",
  epic: "accent",
  legendary: "accent",
};

export function AchievementsGrid({
  achievements,
  compact = false,
}: {
  achievements: Achievement[];
  compact?: boolean;
}) {
  if (achievements.length === 0) {
    return (
      <p className="text-sm text-[var(--muted)]">
        Keep shipping — achievements unlock as your graph grows.
      </p>
    );
  }

  if (compact) {
    return (
      <TagList>
        {achievements.map((badge) => (
          <Tag key={badge.id} tone={rarityTone[badge.rarity]}>
            <span aria-hidden>{badge.icon}</span>
            {badge.name}
          </Tag>
        ))}
      </TagList>
    );
  }

  return (
    <div className="space-y-4">
      <TagList>
        {achievements.map((badge) => (
          <Tag key={badge.id} tone={rarityTone[badge.rarity]}>
            <span aria-hidden>{badge.icon}</span>
            {badge.name}
          </Tag>
        ))}
      </TagList>
      <ul className="space-y-2">
        {achievements.map((badge) => (
          <li key={badge.id} className="flex gap-2 text-sm">
            <span aria-hidden>{badge.icon}</span>
            <span>
              <span className="font-medium text-[var(--fg)]">{badge.name}</span>
              <span className="text-[var(--muted)]"> — {badge.description}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
