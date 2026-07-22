import { languageColor } from "@/lib/constants";
import type { GitHubProfileData, LanguageShare } from "@/lib/types";
import { percent } from "@/lib/utils";

export function computeLanguages(profile: GitHubProfileData): LanguageShare[] {
  const totals = new Map<string, number>();
  for (const repo of profile.repos) {
    for (const lang of repo.languages) {
      totals.set(lang.name, (totals.get(lang.name) ?? 0) + lang.size);
    }
  }
  const totalBytes = [...totals.values()].reduce((a, b) => a + b, 0);
  return [...totals.entries()]
    .map(([name, bytes]) => ({
      name,
      bytes,
      percent: percent(bytes, totalBytes),
      color: languageColor(name),
    }))
    .sort((a, b) => b.bytes - a.bytes);
}

export function scoreCommitMessage(message: string): number {
  const firstLine = message.split("\n")[0]?.trim() ?? "";
  if (!firstLine) return 0;

  let score = 4;
  const lower = firstLine.toLowerCase();

  if (firstLine.length >= 20) score += 2;
  if (firstLine.length >= 40) score += 1;
  if (firstLine.length < 8) score -= 3;
  if (/^(fix|wip|update|changes|misc|asdf|tmp)\b/i.test(firstLine)) score -= 3;
  if (/^(feat|fix|docs|refactor|perf|test|chore|ci|build|style)(\(.+\))?!?:/.test(firstLine)) {
    score += 3;
  }
  if (/\b(why|because|to|for|when|after|before|prevent|enable|disable)\b/i.test(firstLine)) {
    score += 1;
  }
  if (/[A-Z]/.test(firstLine[0] ?? "")) score += 0.5;
  if (lower.includes("overflow") || lower.includes("race") || lower.includes("security")) {
    score += 1;
  }
  if (firstLine.includes("…") || firstLine.endsWith("...")) score -= 1;
  if (/[!?]{2,}|lol|lmao|oops|yolo|hack/i.test(firstLine)) score -= 2;

  return Math.max(0, Math.min(10, Math.round(score)));
}

export function analyzeCommitMessages(messages: string[]) {
  if (messages.length === 0) {
    return {
      score: 50,
      grade: "Average" as const,
      examples: [] as { message: string; score: number }[],
    };
  }

  const scored = messages.map((message) => ({
    message: message.split("\n")[0].slice(0, 120),
    score: scoreCommitMessage(message),
  }));

  const avg = scored.reduce((s, x) => s + x.score, 0) / scored.length;
  const normalized = Math.round((avg / 10) * 100);

  const grade =
    normalized >= 90
      ? ("Legendary" as const)
      : normalized >= 75
        ? ("Excellent" as const)
        : normalized >= 55
          ? ("Good" as const)
          : normalized >= 35
            ? ("Average" as const)
            : ("Chaotic" as const);

  const sorted = [...scored].sort((a, b) => a.score - b.score);
  const examples = [
    ...sorted.slice(0, 2),
    ...sorted.slice(-2).reverse(),
  ].filter(
    (item, index, arr) =>
      arr.findIndex((x) => x.message === item.message) === index,
  );

  return { score: normalized, grade, examples };
}

export function computeStreaks(contributions: GitHubProfileData["contributions"]) {
  const days = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
  let longest = 0;
  let current = 0;
  let running = 0;

  for (const day of days) {
    if (day.count > 0) {
      running += 1;
      longest = Math.max(longest, running);
    } else {
      running = 0;
    }
  }

  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current += 1;
    else if (current > 0) break;
    else if (i === days.length - 1) {
      // today empty — allow streak to continue from yesterday
      continue;
    } else break;
  }

  const activeDays = days.filter((d) => d.count > 0).length;
  const consistency = Math.round((activeDays / Math.max(days.length, 1)) * 100);

  return { longest, current, consistency };
}

export function inferSchedule(profile: GitHubProfileData) {
  const hourBuckets = new Array(24).fill(0);
  let weekend = 0;
  let weekday = 0;

  for (const repo of profile.repos) {
    for (const commit of repo.recentCommits) {
      const d = new Date(commit.committedDate);
      hourBuckets[d.getUTCHours()] += 1;
      const day = d.getUTCDay();
      if (day === 0 || day === 6) weekend += 1;
      else weekday += 1;
    }
  }

  // Also use contribution weekday distribution
  for (const day of profile.contributions) {
    if (day.count === 0) continue;
    if (day.weekday === 0 || day.weekday === 6) weekend += day.count * 0.2;
    else weekday += day.count * 0.2;
  }

  const night = hourBuckets.slice(0, 5).reduce((a, b) => a + b, 0) +
    hourBuckets.slice(22).reduce((a, b) => a + b, 0);
  const morning = hourBuckets.slice(5, 11).reduce((a, b) => a + b, 0);
  const dayTime = hourBuckets.slice(11, 18).reduce((a, b) => a + b, 0);
  const late = hourBuckets.slice(18, 22).reduce((a, b) => a + b, 0);

  const weekendRatio = weekend / Math.max(weekend + weekday, 1);

  if (weekendRatio > 0.45) {
    return {
      schedule: "Weekend Warrior" as const,
      reason:
        "A large share of your contributions land on Saturdays and Sundays — classic weekend shipping energy.",
    };
  }
  if (night >= morning && night >= dayTime && night >= late) {
    return {
      schedule: "Late Night Hacker" as const,
      reason:
        "Your commit timestamps cluster after midnight UTC. The bugs fear your 2am focus.",
    };
  }
  if (late >= morning && late >= dayTime) {
    return {
      schedule: "Night Owl" as const,
      reason:
        "Evenings are when you ship. Sunset is just your compile time.",
    };
  }
  if (morning >= dayTime) {
    return {
      schedule: "Morning Coder" as const,
      reason:
        "You front-load the day with commits. Coffee first, PR second.",
    };
  }
  return {
    schedule: "Daytime Builder" as const,
    reason:
      "Your activity peaks during standard working hours — reliable, steady, production-minded.",
  };
}
