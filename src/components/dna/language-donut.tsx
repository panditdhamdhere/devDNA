"use client";

import { motion } from "framer-motion";
import type { LanguageShare } from "@/lib/types";
import { Tag, TagList } from "@/components/ui/tag";

/** GitHub-style stacked language bar + tags */
export function LanguageDonut({ languages }: { languages: LanguageShare[] }) {
  const data = languages.slice(0, 8);
  if (data.length === 0) {
    return <p className="text-sm text-[var(--muted)]">No language data.</p>;
  }

  return (
    <div className="space-y-2.5">
      <div
        className="flex h-2 w-full overflow-hidden rounded-full bg-white/5"
        role="img"
        aria-label="Language distribution"
      >
        {data.map((lang) => (
          <motion.span
            key={lang.name}
            title={`${lang.name} ${lang.percent}%`}
            initial={{ flexGrow: 0 }}
            animate={{ flexGrow: Math.max(lang.percent, 1) }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full first:rounded-l-full last:rounded-r-full"
            style={{ background: lang.color, flexBasis: 0 }}
          />
        ))}
      </div>
      <TagList>
        {data.slice(0, 6).map((lang) => (
          <Tag key={lang.name} dot={lang.color}>
            {lang.name}{" "}
            <span className="font-mono text-[var(--muted)]">{lang.percent}%</span>
          </Tag>
        ))}
      </TagList>
    </div>
  );
}
