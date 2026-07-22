import { fetchGitHubProfile } from "@/lib/github/client";
import {
  analyzeCommitMessages,
  computeLanguages,
  computeStreaks,
  inferSchedule,
} from "@/lib/dna/metrics";
import {
  buildAiSummary,
  codingHoroscope,
  computeAlignment,
  computeFunStats,
  computePowerLevel,
  humorousExtras,
  inferDeveloperType,
  inferEngineeringStyle,
  languageTimeline,
  repoPersonalities,
  scoreAiUsage,
  scoreChaos,
  scoreDocumentation,
  scoreTesting,
  unlockAchievements,
} from "@/lib/dna/scoring";
import { cacheKey, getCached, setCache } from "@/lib/cache/memory";
import type { CompareResult, DeveloperDnaReport } from "@/lib/types";
import { safeUsername } from "@/lib/utils";

const DNA_TTL = 1000 * 60 * 30;

export async function generateDeveloperDna(
  rawUsername: string,
): Promise<DeveloperDnaReport> {
  const username = safeUsername(rawUsername);
  if (!username) {
    throw new Error("Please enter a GitHub username.");
  }

  const key = cacheKey("dna", username);
  const cached = getCached<DeveloperDnaReport>(key);
  if (cached) return cached;

  const profile = await fetchGitHubProfile(username);
  const languages = computeLanguages(profile);
  const primaryLanguage = languages[0] ?? null;
  const allMessages = profile.repos.flatMap((r) => r.commitMessages);
  const commits = analyzeCommitMessages(allMessages);
  const streaks = computeStreaks(profile.contributions);
  const schedule = inferSchedule(profile);
  const testing = scoreTesting(profile);
  const documentation = scoreDocumentation(profile);
  const ai = scoreAiUsage(profile);
  const chaos = scoreChaos(profile, commits.score);
  const developerType = inferDeveloperType(profile, languages);
  const style = inferEngineeringStyle(profile, testing.score, documentation.score);
  const powerLevel = computePowerLevel(
    profile,
    streaks.consistency,
    testing.score,
    documentation.score,
    commits.score,
  );
  const funStats = computeFunStats(profile, chaos.index, schedule.schedule);
  const achievements = unlockAchievements(
    profile,
    languages,
    streaks.longest,
    testing.score,
    documentation.score,
    schedule.schedule,
    chaos.level,
  );
  const extras = humorousExtras(
    profile,
    powerLevel,
    chaos.index,
    streaks.consistency,
  );
  const alignment = computeAlignment(
    testing.score,
    documentation.score,
    chaos.index,
    streaks.consistency,
  );

  const dna = {
    developerType: developerType.type,
    developerTypeReason: developerType.reason,
    primaryLanguage,
    languages,
    codingSchedule: schedule.schedule,
    codingScheduleReason: schedule.reason,
    commitMessageScore: commits.score,
    commitGrade: commits.grade,
    commitExamples: commits.examples,
    consistencyScore: streaks.consistency,
    longestStreak: streaks.longest,
    currentStreak: streaks.current,
    engineeringStyle: style.style,
    engineeringStyleReason: style.reason,
    testingScore: testing.score,
    testingReason: testing.reason,
    documentationScore: documentation.score,
    documentationReason: documentation.reason,
    aiUsageLevel: ai.level,
    aiUsageScore: ai.score,
    aiUsageReason: ai.reason,
    chaosIndex: chaos.index,
    chaosLevel: chaos.level,
    chaosReason: chaos.reason,
    powerLevel,
    openSourceImpact: extras.openSourceImpact,
    burnoutRisk: extras.burnoutRisk,
    touchGrassScore: extras.touchGrassScore,
    rubberDuckCompatibility: extras.rubberDuckCompatibility,
    ctoLikelihood: extras.ctoLikelihood,
    startupValuation: extras.startupValuation,
    alignment,
    achievements,
    funStats,
    aiSummary: buildAiSummary({
      username: profile.login,
      type: developerType.type,
      language: primaryLanguage?.name ?? null,
      schedule: schedule.schedule,
      style: style.style,
      docs: documentation.score,
      testing: testing.score,
      chaos: chaos.level,
      aiLevel: ai.level,
    }),
    codingHoroscope: codingHoroscope(
      profile.login,
      developerType.type,
      schedule.schedule,
    ),
    languageTimeline: languageTimeline(profile, languages),
    repoPersonalities: repoPersonalities(profile),
  };

  const report: DeveloperDnaReport = {
    profile,
    dna,
    generatedAt: new Date().toISOString(),
  };

  setCache(key, report, DNA_TTL);
  return report;
}

export async function compareDevelopers(
  userA: string,
  userB: string,
): Promise<CompareResult> {
  const [a, b] = await Promise.all([
    generateDeveloperDna(userA),
    generateDeveloperDna(userB),
  ]);

  const categories = [
    { name: "Power Level", a: a.dna.powerLevel / 100, b: b.dna.powerLevel / 100 },
    { name: "Consistency", a: a.dna.consistencyScore, b: b.dna.consistencyScore },
    { name: "Testing", a: a.dna.testingScore, b: b.dna.testingScore },
    { name: "Documentation", a: a.dna.documentationScore, b: b.dna.documentationScore },
    { name: "Commit Quality", a: a.dna.commitMessageScore, b: b.dna.commitMessageScore },
    { name: "Open Source Impact", a: a.dna.openSourceImpact, b: b.dna.openSourceImpact },
    {
      name: "Production Survival",
      a: Math.round(
        (a.dna.testingScore + a.dna.documentationScore + a.dna.consistencyScore) / 3,
      ),
      b: Math.round(
        (b.dna.testingScore + b.dna.documentationScore + b.dna.consistencyScore) / 3,
      ),
    },
  ].map((c) => ({
    ...c,
    a: Math.round(c.a),
    b: Math.round(c.b),
    winner: c.a === c.b ? "tie" : c.a > c.b ? a.profile.login : b.profile.login,
  }));

  const scoreA = categories.reduce((s, c) => s + c.a, 0);
  const scoreB = categories.reduce((s, c) => s + c.b, 0);
  const winnerUsername =
    scoreA === scoreB
      ? a.profile.login
      : scoreA > scoreB
        ? a.profile.login
        : b.profile.login;

  const winnerReport = winnerUsername === a.profile.login ? a : b;
  const reason = `${winnerUsername} would survive production with stronger ${
    categories.sort((x, y) => Math.abs(y.a - y.b) - Math.abs(x.a - x.b))[0]?.name ??
    "overall"
  } signals, a power level of ${winnerReport.dna.powerLevel}, and chaos held at ${winnerReport.dna.chaosLevel}.`;

  return {
    userA: a,
    userB: b,
    winner: {
      username: winnerUsername,
      reason,
      scoreA,
      scoreB,
    },
    categories,
  };
}
