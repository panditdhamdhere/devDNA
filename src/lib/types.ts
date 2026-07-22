export type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export type DeveloperType =
  | "Backend Wizard"
  | "Frontend Architect"
  | "Rust Evangelist"
  | "Blockchain Builder"
  | "AI Hacker"
  | "Open Source Hero"
  | "Weekend Warrior"
  | "Bug Hunter"
  | "Startup Founder"
  | "Full Stack Generalist"
  | "DevOps Alchemist"
  | "Mobile Craftsperson"
  | "Data Whisperer"
  | "Systems Sorcerer";

export type CodingSchedule =
  | "Morning Coder"
  | "Daytime Builder"
  | "Night Owl"
  | "Late Night Hacker"
  | "Weekend Warrior";

export type EngineeringStyle =
  | "Performance First"
  | "Clean Architecture"
  | "Rapid Prototyper"
  | "Security First"
  | "Minimalist"
  | "Open Source Maintainer"
  | "Experimental Hacker";

export type CommitGrade =
  | "Chaotic"
  | "Average"
  | "Good"
  | "Excellent"
  | "Legendary";

export type ChaosLevel =
  | "Calm"
  | "Balanced"
  | "Chaotic Neutral"
  | "Chaos Lord";

export type AiUsageLevel = "Low" | "Medium" | "Power User";

export interface LanguageShare {
  name: string;
  bytes: number;
  percent: number;
  color: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  weekday: number;
}

export interface RepoSnapshot {
  id: string;
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  forkCount: number;
  isFork: boolean;
  isArchived: boolean;
  primaryLanguage: string | null;
  languages: { name: string; size: number }[];
  topics: string[];
  createdAt: string;
  updatedAt: string;
  pushedAt: string | null;
  diskUsage: number;
  hasReadme: boolean;
  hasTests: boolean;
  testSignals: string[];
  hasDocs: boolean;
  documentationSignals: string[];
  aiSignals: string[];
  dependencySignals: string[];
  commitMessages: string[];
  recentCommits: {
    message: string;
    committedDate: string;
    additions: number;
    deletions: number;
  }[];
}

export interface GitHubProfileData {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  url: string;
  location: string | null;
  company: string | null;
  websiteUrl: string | null;
  twitterUsername: string | null;
  createdAt: string;
  followers: number;
  following: number;
  publicRepos: number;
  totalStars: number;
  totalForks: number;
  contributions: ContributionDay[];
  totalContributions: number;
  repos: RepoSnapshot[];
  fetchedAt: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: Rarity;
}

export interface FunStats {
  estimatedTabsOpen: number;
  averageDebugSessionMinutes: number;
  likelihoodOfGooglingErrors: number;
  probabilityOfItWorksOnMyMachine: number;
  chanceOfWritingTodos: number;
  estimatedKeyboardWear: number;
  estimatedStackOverflowVisits: number;
  estimatedCoffeeCupsPerDay: number;
  coffeeReason: string;
}

export interface DnaScores {
  developerType: DeveloperType;
  developerTypeReason: string;
  primaryLanguage: LanguageShare | null;
  languages: LanguageShare[];
  codingSchedule: CodingSchedule;
  codingScheduleReason: string;
  commitMessageScore: number;
  commitGrade: CommitGrade;
  commitExamples: { message: string; score: number }[];
  consistencyScore: number;
  longestStreak: number;
  currentStreak: number;
  engineeringStyle: EngineeringStyle;
  engineeringStyleReason: string;
  testingScore: number;
  testingReason: string;
  documentationScore: number;
  documentationReason: string;
  aiUsageLevel: AiUsageLevel;
  aiUsageScore: number;
  aiUsageReason: string;
  chaosIndex: number;
  chaosLevel: ChaosLevel;
  chaosReason: string;
  powerLevel: number;
  openSourceImpact: number;
  burnoutRisk: number;
  touchGrassScore: number;
  rubberDuckCompatibility: number;
  ctoLikelihood: number;
  startupValuation: string;
  alignment: {
    x: number;
    y: number;
    label: string;
  };
  achievements: Achievement[];
  funStats: FunStats;
  aiSummary: string;
  codingHoroscope: string;
  languageTimeline: { year: number; languages: LanguageShare[] }[];
  repoPersonalities: {
    name: string;
    personality: string;
    vibe: string;
  }[];
}

export interface DeveloperDnaReport {
  profile: GitHubProfileData;
  dna: DnaScores;
  generatedAt: string;
}

export interface CompareResult {
  userA: DeveloperDnaReport;
  userB: DeveloperDnaReport;
  winner: {
    username: string;
    reason: string;
    scoreA: number;
    scoreB: number;
  };
  categories: {
    name: string;
    a: number;
    b: number;
    winner: string;
  }[];
}
