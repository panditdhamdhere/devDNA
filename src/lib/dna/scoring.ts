import type {
  Achievement,
  AiUsageLevel,
  ChaosLevel,
  DeveloperType,
  EngineeringStyle,
  FunStats,
  GitHubProfileData,
  LanguageShare,
  Rarity,
} from "@/lib/types";
import { clamp, seededRandom } from "@/lib/utils";

export function inferDeveloperType(
  profile: GitHubProfileData,
  languages: LanguageShare[],
): { type: DeveloperType; reason: string } {
  const topics = profile.repos.flatMap((r) => r.topics).join(" ").toLowerCase();
  const desc = profile.repos
    .map((r) => `${r.name} ${r.description ?? ""}`)
    .join(" ")
    .toLowerCase();
  const bio = (profile.bio ?? "").toLowerCase();
  const top = languages[0]?.name ?? "";
  const corpus = `${topics} ${desc} ${bio}`;

  const stars = profile.totalStars;
  const weekendish =
    profile.contributions.filter(
      (d) => d.count > 0 && (d.weekday === 0 || d.weekday === 6),
    ).length >
    profile.contributions.filter(
      (d) => d.count > 0 && d.weekday > 0 && d.weekday < 6,
    ).length *
      0.4;

  if (/solidity|ethereum|blockchain|web3|defi|nft|cairo|move/.test(corpus)) {
    return {
      type: "Blockchain Builder",
      reason: "Repos and topics scream on-chain systems, contracts, and crypto infra.",
    };
  }
  if (/ai|ml|llm|openai|langchain|transformer|pytorch|tensorflow/.test(corpus)) {
    return {
      type: "AI Hacker",
      reason: "Your repos lean into AI/ML tooling, models, and agent experiments.",
    };
  }
  if (top === "Rust" || languages.find((l) => l.name === "Rust" && l.percent >= 25)) {
    return {
      type: "Rust Evangelist",
      reason: "Rust is a major share of your language DNA — fearless concurrency vibes.",
    };
  }
  if (/react|next|vue|svelte|css|tailwind|frontend|ui/.test(corpus) && /node|express|api|django|rails|spring/.test(corpus)) {
    return {
      type: "Full Stack Generalist",
      reason: "You bounce between UI craft and server logic like it's one continuum.",
    };
  }
  if (
    ["TypeScript", "JavaScript", "CSS", "HTML", "Vue", "Svelte"].includes(top) &&
    /ui|frontend|react|next|vue|component/.test(corpus)
  ) {
    return {
      type: "Frontend Architect",
      reason: "Interfaces, components, and frontend stacks dominate your public work.",
    };
  }
  if (
    ["Go", "Java", "C#", "Python", "Ruby", "PHP", "Elixir"].includes(top) ||
    /api|backend|server|microservice|database|postgres/.test(corpus)
  ) {
    return {
      type: "Backend Wizard",
      reason: "APIs, services, and systems thinking show up across your repositories.",
    };
  }
  if (/docker|kubernetes|terraform|devops|ci|infra|ansible/.test(corpus)) {
    return {
      type: "DevOps Alchemist",
      reason: "Infrastructure and delivery tooling are woven through your projects.",
    };
  }
  if (/ios|android|flutter|swift|kotlin|react-native|mobile/.test(corpus)) {
    return {
      type: "Mobile Craftsperson",
      reason: "Mobile platforms and app shipping patterns are front and center.",
    };
  }
  if (/data|analytics|spark|pandas|etl|warehouse|sql/.test(corpus)) {
    return {
      type: "Data Whisperer",
      reason: "Pipelines, analysis, and data-shaped problems populate your graph.",
    };
  }
  if (["C", "C++", "Zig", "Assembly", "Rust"].includes(top) && /kernel|os|embedded|system/.test(corpus)) {
    return {
      type: "Systems Sorcerer",
      reason: "Low-level languages and systems topics define your craft.",
    };
  }
  if (stars >= 200 || profile.followers >= 500) {
    return {
      type: "Open Source Hero",
      reason: "Stars and followers suggest your work reaches far beyond your laptop.",
    };
  }
  if (weekendish) {
    return {
      type: "Weekend Warrior",
      reason: "Weekends light up your contribution graph — side-quest energy confirmed.",
    };
  }
  if (/fix|bug|issue|debug/.test(corpus) || profile.repos.some((r) => /fix|bug/.test(r.name))) {
    return {
      type: "Bug Hunter",
      reason: "Your trail of fixes and issue-shaped repos reads like a detective novel.",
    };
  }
  if (profile.publicRepos >= 40 && profile.followers < 100) {
    return {
      type: "Startup Founder",
      reason: "Lots of ships, many experiments — founder-mode repository sprawl.",
    };
  }
  return {
    type: "Full Stack Generalist",
    reason: "You spread across stacks with balanced language and topic signals.",
  };
}

export function inferEngineeringStyle(
  profile: GitHubProfileData,
  testingScore: number,
  documentationScore: number,
): { style: EngineeringStyle; reason: string } {
  const corpus = profile.repos
    .map((r) => `${r.name} ${r.description ?? ""} ${r.topics.join(" ")}`)
    .join(" ")
    .toLowerCase();
  const archivedRatio =
    profile.repos.filter((r) => r.isArchived).length /
    Math.max(profile.repos.length, 1);
  const avgStars =
    profile.repos.reduce((s, r) => s + r.stargazerCount, 0) /
    Math.max(profile.repos.length, 1);

  if (/security|audit|auth|crypto|owasp|vuln/.test(corpus)) {
    return {
      style: "Security First",
      reason: "Security keywords and hardening themes appear often in your public work.",
    };
  }
  if (/perf|performance|optimize|benchmark|latency|fast/.test(corpus)) {
    return {
      style: "Performance First",
      reason: "Optimization and performance language shows up across repos and topics.",
    };
  }
  if (documentationScore >= 70 && testingScore >= 60 && avgStars > 5) {
    return {
      style: "Open Source Maintainer",
      reason: "Docs, tests, and community stars suggest long-term maintainer instincts.",
    };
  }
  if (documentationScore >= 75 && testingScore >= 65) {
    return {
      style: "Clean Architecture",
      reason: "Strong documentation and testing discipline point to structured craft.",
    };
  }
  if (profile.repos.length >= 25 && archivedRatio > 0.2) {
    return {
      style: "Rapid Prototyper",
      reason: "Many repos and archived experiments read as high-velocity prototyping.",
    };
  }
  if (
    profile.repos.filter((r) => (r.languages.length <= 2) && r.hasReadme).length >
    profile.repos.length * 0.5
  ) {
    return {
      style: "Minimalist",
      reason: "Focused language sets and tidy README presence suggest minimal surface area.",
    };
  }
  return {
    style: "Experimental Hacker",
    reason: "Your graph looks exploratory — curious forks of ideas more than a single dogma.",
  };
}

export function scoreTesting(profile: GitHubProfileData) {
  if (profile.repos.length === 0) {
    return { score: 20, reason: "Not enough public repositories to judge testing habits." };
  }
  const withTests = profile.repos.filter((r) => r.hasTests).length;
  const ratio = withTests / profile.repos.length;
  const signalBoost = Math.min(
    20,
    profile.repos.reduce((s, r) => s + r.testSignals.length, 0),
  );
  const score = clamp(Math.round(ratio * 70 + signalBoost + 10), 0, 100);
  return {
    score,
    reason: `${withTests}/${profile.repos.length} repos show test signals (${[
      ...new Set(profile.repos.flatMap((r) => r.testSignals)),
    ]
      .slice(0, 5)
      .join(", ") || "none detected"}).`,
  };
}

export function scoreDocumentation(profile: GitHubProfileData) {
  if (profile.repos.length === 0) {
    return { score: 15, reason: "No public repositories available for documentation analysis." };
  }
  const withReadme = profile.repos.filter((r) => r.hasReadme).length;
  const withDesc = profile.repos.filter((r) => (r.description ?? "").length > 20).length;
  const docSignals = profile.repos.reduce((s, r) => s + r.documentationSignals.length, 0);
  const score = clamp(
    Math.round(
      (withReadme / profile.repos.length) * 45 +
        (withDesc / profile.repos.length) * 25 +
        Math.min(25, docSignals * 2) +
        5,
    ),
    0,
    100,
  );
  return {
    score,
    reason: `${withReadme} READMEs, ${withDesc} solid descriptions, plus docs/wiki/badge signals across your graph.`,
  };
}

export function scoreAiUsage(profile: GitHubProfileData): {
  level: AiUsageLevel;
  score: number;
  reason: string;
} {
  const signals = [
    ...new Set(profile.repos.flatMap((r) => r.aiSignals)),
  ];
  const hits = profile.repos.reduce((s, r) => s + r.aiSignals.length, 0);
  const score = clamp(hits * 12 + signals.length * 8, 0, 100);
  const level: AiUsageLevel =
    score >= 60 ? "Power User" : score >= 25 ? "Medium" : "Low";
  return {
    level,
    score,
    reason:
      signals.length > 0
        ? `Detected AI-adjacent signals: ${signals.slice(0, 6).join(", ")}.`
        : "Little to no public evidence of AI tooling, SDKs, or generated-comment markers.",
  };
}

export function scoreChaos(profile: GitHubProfileData, commitScore: number): {
  index: number;
  level: ChaosLevel;
  reason: string;
} {
  const langCount = new Set(
    profile.repos.flatMap((r) => r.languages.map((l) => l.name)),
  ).size;
  const archived = profile.repos.filter((r) => r.isArchived).length;
  const noReadme = profile.repos.filter((r) => !r.hasReadme).length;
  const huge = profile.repos.filter((r) => r.diskUsage > 50_000).length;
  const unfinished = profile.repos.filter(
    (r) => !r.hasReadme && r.stargazerCount === 0 && r.diskUsage < 200,
  ).length;
  const deps = profile.repos.filter((r) => r.dependencySignals.length > 0).length;

  let index = 20;
  index += Math.min(25, langCount * 2);
  index += Math.min(15, archived * 3);
  index += Math.min(15, noReadme * 2);
  index += Math.min(10, huge * 4);
  index += Math.min(15, unfinished * 2);
  index += Math.min(10, Math.floor(deps / 3));
  index += Math.max(0, 40 - commitScore) * 0.4;
  index = clamp(Math.round(index), 0, 100);

  const level: ChaosLevel =
    index >= 75
      ? "Chaos Lord"
      : index >= 55
        ? "Chaotic Neutral"
        : index >= 30
          ? "Balanced"
          : "Calm";

  return {
    index,
    level,
    reason: `Language sprawl (${langCount}), archived repos (${archived}), missing READMEs (${noReadme}), and commit chaos all feed the index.`,
  };
}

export function computePowerLevel(
  profile: GitHubProfileData,
  consistency: number,
  testing: number,
  docs: number,
  commitScore: number,
) {
  const raw =
    Math.log10(profile.totalStars + 10) * 900 +
    Math.log10(profile.followers + 10) * 700 +
    Math.log10(profile.totalContributions + 10) * 800 +
    consistency * 12 +
    testing * 8 +
    docs * 8 +
    commitScore * 6 +
    profile.repos.length * 15;
  return clamp(Math.round(raw), 0, 9999);
}

export function computeFunStats(
  profile: GitHubProfileData,
  chaos: number,
  schedule: string,
): FunStats {
  const rand = seededRandom(profile.login + profile.createdAt);
  const nightBoost =
    schedule.includes("Night") || schedule.includes("Late") ? 1.25 : 1;
  const cups = clamp(
    Math.round(3 + chaos / 20 + profile.publicRepos / 30 + rand() * 2) * nightBoost,
    1,
    14,
  );

  return {
    estimatedTabsOpen: Math.round(12 + chaos / 4 + rand() * 20),
    averageDebugSessionMinutes: Math.round(25 + (100 - chaos) / 3 + rand() * 40),
    likelihoodOfGooglingErrors: clamp(55 + Math.round(rand() * 40), 40, 99),
    probabilityOfItWorksOnMyMachine: clamp(20 + Math.round(chaos / 2 + rand() * 30), 10, 95),
    chanceOfWritingTodos: clamp(30 + Math.round((100 - docsSafe(profile)) / 2 + rand() * 20), 15, 98),
    estimatedKeyboardWear: clamp(Math.round(profile.totalContributions / 80 + chaos / 3), 5, 99),
    estimatedStackOverflowVisits: Math.round(200 + profile.totalContributions * 0.4 + rand() * 500),
    estimatedCoffeeCupsPerDay: Math.round(cups),
    coffeeReason:
      nightBoost > 1
        ? "Night commits demand caffeine logistics. The CI pipeline runs on espresso."
        : chaos > 60
          ? "Chaotic repo energy correlates strongly with mug-per-hour throughput."
          : "Steady shipping still requires a respectable daily brew quota.",
  };
}

function docsSafe(profile: GitHubProfileData) {
  const withReadme = profile.repos.filter((r) => r.hasReadme).length;
  return (withReadme / Math.max(profile.repos.length, 1)) * 100;
}

export function unlockAchievements(
  profile: GitHubProfileData,
  languages: LanguageShare[],
  longestStreak: number,
  testingScore: number,
  docsScore: number,
  schedule: string,
  chaosLevel: ChaosLevel,
): Achievement[] {
  const badges: Achievement[] = [];
  const push = (
    id: string,
    name: string,
    description: string,
    icon: string,
    rarity: Rarity,
  ) => badges.push({ id, name, description, icon, rarity });

  if (longestStreak >= 100) {
    push("100-day", "100 Day Survivor", "Maintained a contribution streak of 100+ days.", "🔥", "legendary");
  } else if (longestStreak >= 30) {
    push("30-day", "Streak Starter", "Kept a 30-day contribution streak alive.", "⚡", "rare");
  }

  if (profile.totalStars >= 500) {
    push("oss-hero", "OSS Hero", "Collected 500+ stars across public repositories.", "🌟", "epic");
  } else if (profile.totalStars >= 50) {
    push("star-catcher", "Star Catcher", "Earned 50+ stars from the community.", "✨", "uncommon");
  }

  if (languages.some((l) => l.name === "Rust" && l.percent >= 20)) {
    push("rustacean", "Rustacean", "Rust makes up a meaningful slice of your DNA.", "🦀", "rare");
  }

  if (docsScore >= 75) {
    push("doc-monk", "Documentation Monk", "READMEs and docs appear consistently across repos.", "📚", "rare");
  }

  if (testingScore >= 70) {
    push("test-champ", "Test Champion", "Test signals show up in most of your projects.", "🧪", "rare");
  }

  if (schedule === "Weekend Warrior") {
    push("weekend", "Weekend Warrior", "Weekends are your primary shipping window.", "🛠️", "uncommon");
  }
  if (schedule === "Night Owl" || schedule === "Late Night Hacker") {
    push("night-owl", "Night Owl", "You code while the rest of the world sleeps.", "🦉", "uncommon");
  }

  if (profile.repos.some((r) => /fix|bug|patch/i.test(r.name + (r.description ?? "")))) {
    push("bug-slayer", "Bug Slayer", "Your history includes dedicated fix-focused work.", "🐛", "common");
  }

  if (profile.repos.some((r) => r.topics.some((t) => /security|audit|auth/.test(t)))) {
    push("security", "Security Guardian", "Security-flavored topics appear in your repos.", "🛡️", "epic");
  }

  const fridayShips = profile.repos.flatMap((r) => r.recentCommits).filter((c) => {
    const d = new Date(c.committedDate);
    return d.getUTCDay() === 5;
  }).length;
  if (fridayShips >= 5) {
    push("ship-friday", "Ship It Friday", "You deploy courage on Fridays.", "🚀", "uncommon");
  }

  if (profile.publicRepos >= 40) {
    push("oss-addict", "Open Source Addict", "40+ public repositories — collecting is a lifestyle.", "📦", "rare");
  }

  if (profile.publicRepos >= 20 && profile.followers < 80) {
    push("one-man", "One Man Startup", "Many products, one founder energy.", "🏢", "epic");
  }

  const depHeavy = profile.repos.filter((r) => r.dependencySignals.length >= 2).length;
  if (depHeavy >= 8) {
    push("deps", "Dependency Collector", "Lockfiles multiply across your empire.", "📚", "common");
  }

  if (chaosLevel === "Chaos Lord") {
    push("chaos", "Chaos Lord", "Your Chaos Index entered the danger zone.", "🌪️", "legendary");
  }

  const refactory = profile.repos.flatMap((r) => r.commitMessages).filter((m) =>
    /refactor/i.test(m),
  ).length;
  if (refactory >= 8) {
    push("refactor", "Refactor Wizard", "Refactor commits appear often in your history.", "🧙", "rare");
  }

  const merges = profile.repos.flatMap((r) => r.commitMessages).filter((m) =>
    /merge/i.test(m),
  ).length;
  if (merges >= 10) {
    push("merge", "Merge Master", "Merge commits are a recurring ritual.", "🔀", "uncommon");
  }

  return badges.slice(0, 12);
}

export function buildAiSummary(input: {
  username: string;
  type: string;
  language: string | null;
  schedule: string;
  style: string;
  docs: number;
  testing: number;
  chaos: ChaosLevel;
  aiLevel: string;
}): string {
  const langBit = input.language
    ? `a ${input.type.toLowerCase()} with ${input.language} in your core`
    : `a ${input.type.toLowerCase()}`;
  const docsBit =
    input.docs >= 70
      ? "your repositories are well documented"
      : input.docs >= 40
        ? "your documentation is serviceable but uneven"
        : "your READMEs could use a renaissance";
  const testBit =
    input.testing >= 65
      ? "tests show up as a real habit"
      : "testing discipline is more aspirational than enforced";
  return `Your Developer DNA shows you're ${langBit}. Most of your coding aligns with a ${input.schedule.toLowerCase()} rhythm, your engineering style skews ${input.style.toLowerCase()}, ${docsBit}, and ${testBit}. Chaos rating: ${input.chaos}. AI tooling footprint: ${input.aiLevel}. Overall — unmistakably you.`;
}

export function codingHoroscope(username: string, type: string, schedule: string) {
  const rand = seededRandom(username + "horoscope");
  const signs = [
    "Mercury is in your CI pipeline",
    "The moon is square your main branch",
    "Saturn demands a changelog",
    "Venus blesses your pull requests",
    "Mars fuels your refactor courage",
  ];
  const advice = [
    "Ship the scary PR before lunch.",
    "Delete one unused dependency today.",
    "Write the README your past self needed.",
    "Touch grass after the next green build.",
    "Pair with a rubber duck before rewriting anything.",
  ];
  return `${signs[Math.floor(rand() * signs.length)]}. As a ${type}, your ${schedule.toLowerCase()} energy peaks mid-cycle — ${advice[Math.floor(rand() * advice.length)]}`;
}

export function repoPersonalities(profile: GitHubProfileData) {
  const vibes = [
    ["Overachiever", "Has opinions about folder structure"],
    ["Chaotic Good", "Works somehow, documented nowhere"],
    ["Legacy Elder", "Older than some npm majors"],
    ["Side Quest", "Started at 1am, paused forever"],
    ["Crowd Favorite", "Stars outweigh commits"],
    ["Lab Notebook", "Experiment with a README"],
    ["Fortress", "Types everywhere, vibes optional"],
    ["Speedrun", "MVP shipped, polish pending"],
  ] as const;

  return profile.repos.slice(0, 8).map((repo, i) => {
    const rand = seededRandom(repo.id + i);
    const [personality, vibe] = vibes[Math.floor(rand() * vibes.length)];
    return { name: repo.name, personality, vibe };
  });
}

export function languageTimeline(profile: GitHubProfileData, languages: LanguageShare[]) {
  const byYear = new Map<number, Map<string, number>>();
  for (const repo of profile.repos) {
    const year = new Date(repo.createdAt).getFullYear();
    if (!byYear.has(year)) byYear.set(year, new Map());
    const map = byYear.get(year)!;
    for (const lang of repo.languages) {
      map.set(lang.name, (map.get(lang.name) ?? 0) + lang.size);
    }
  }

  const years = [...byYear.keys()].sort();
  if (years.length === 0) {
    const now = new Date().getFullYear();
    return [{ year: now, languages: languages.slice(0, 5) }];
  }

  return years.map((year) => {
    const map = byYear.get(year)!;
    const total = [...map.values()].reduce((a, b) => a + b, 0) || 1;
    const langs: LanguageShare[] = [...map.entries()]
      .map(([name, bytes]) => ({
        name,
        bytes,
        percent: Math.round((bytes / total) * 100),
        color: languages.find((l) => l.name === name)?.color ?? "#94a3b8",
      }))
      .sort((a, b) => b.bytes - a.bytes)
      .slice(0, 5);
    return { year, languages: langs };
  });
}

export function computeAlignment(
  testing: number,
  docs: number,
  chaos: number,
  consistency: number,
) {
  const x = clamp(Math.round((docs + testing) / 2 - chaos / 2), -100, 100);
  const y = clamp(Math.round(consistency - chaos / 2), -100, 100);
  let label = "Pragmatic Builder";
  if (x > 30 && y > 30) label = "Lawful Artisan";
  else if (x < -30 && y > 30) label = "Chaotic Consistent";
  else if (x > 30 && y < -30) label = "Documented Wildcard";
  else if (x < -30 && y < -30) label = "Agent of Entropy";
  return { x, y, label };
}

export function humorousExtras(
  profile: GitHubProfileData,
  power: number,
  chaos: number,
  consistency: number,
) {
  const rand = seededRandom(profile.login + "extras");
  const openSourceImpact = clamp(
    Math.round(
      Math.log10(profile.totalStars + 1) * 25 +
        Math.log10(profile.followers + 1) * 20 +
        profile.repos.filter((r) => r.stargazerCount > 5).length * 3,
    ),
    0,
    100,
  );
  const burnoutRisk = clamp(
    Math.round(chaos * 0.35 + (100 - consistency) * 0.25 + profile.publicRepos * 0.4 + rand() * 10),
    5,
    98,
  );
  const touchGrassScore = clamp(100 - burnoutRisk + Math.round(rand() * 10 - 5), 0, 100);
  const rubberDuckCompatibility = clamp(
    Math.round(40 + docsish(profile) * 0.3 + (100 - chaos) * 0.2 + rand() * 15),
    10,
    99,
  );
  const ctoLikelihood = clamp(
    Math.round(power / 120 + openSourceImpact * 0.4 + consistency * 0.2),
    1,
    97,
  );
  const valuationSeed = Math.round(power * (10 + rand() * 40) * (1 + profile.followers / 500));
  const startupValuation =
    valuationSeed >= 1_000_000
      ? `$${(valuationSeed / 1_000_000).toFixed(1)}M imaginary`
      : `$${Math.round(valuationSeed / 1000)}K imaginary`;

  return {
    openSourceImpact,
    burnoutRisk,
    touchGrassScore,
    rubberDuckCompatibility,
    ctoLikelihood,
    startupValuation,
  };
}

function docsish(profile: GitHubProfileData) {
  return (
    (profile.repos.filter((r) => r.hasReadme).length /
      Math.max(profile.repos.length, 1)) *
    100
  );
}
