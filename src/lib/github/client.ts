import { graphql } from "@octokit/graphql";
import { AI_KEYWORDS, DOC_SIGNALS, TEST_SIGNALS } from "@/lib/constants";
import { cacheKey, getCached, setCache } from "@/lib/cache/memory";
import type {
  ContributionDay,
  GitHubProfileData,
  RepoSnapshot,
} from "@/lib/types";

const CACHE_TTL = 1000 * 60 * 30; // 30 minutes

function client() {
  const token = process.env.GITHUB_TOKEN;
  return graphql.defaults({
    headers: token
      ? { authorization: `token ${token}` }
      : {},
  });
}

const PROFILE_QUERY = `
query($login: String!) {
  user(login: $login) {
    login
    name
    bio
    avatarUrl
    url
    location
    company
    websiteUrl
    twitterUsername
    createdAt
    followers { totalCount }
    following { totalCount }
    repositories(
      first: 30
      privacy: PUBLIC
      ownerAffiliations: OWNER
      orderBy: { field: PUSHED_AT, direction: DESC }
    ) {
      totalCount
      nodes {
        id
        name
        description
        url
        stargazerCount
        forkCount
        isFork
        isArchived
        createdAt
        updatedAt
        pushedAt
        diskUsage
        primaryLanguage { name }
        repositoryTopics(first: 8) {
          nodes { topic { name } }
        }
        languages(first: 8, orderBy: { field: SIZE, direction: DESC }) {
          edges { size node { name } }
        }
        object(expression: "HEAD:README.md") { ... on Blob { text } }
        defaultBranchRef {
          target {
            ... on Commit {
              history(first: 20) {
                nodes {
                  message
                  committedDate
                  additions
                  deletions
                }
              }
            }
          }
        }
        tree: object(expression: "HEAD:") {
          ... on Tree {
            entries {
              name
              type
            }
          }
        }
      }
    }
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            weekday
          }
        }
      }
    }
  }
  rateLimit { remaining limit resetAt }
}
`;

type GraphqlUser = {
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
  followers: { totalCount: number };
  following: { totalCount: number };
  repositories: {
    totalCount: number;
    nodes: Array<{
      id: string;
      name: string;
      description: string | null;
      url: string;
      stargazerCount: number;
      forkCount: number;
      isFork: boolean;
      isArchived: boolean;
      createdAt: string;
      updatedAt: string;
      pushedAt: string | null;
      diskUsage: number;
      primaryLanguage: { name: string } | null;
      repositoryTopics: { nodes: Array<{ topic: { name: string } }> };
      languages: { edges: Array<{ size: number; node: { name: string } }> };
      object: { text?: string } | null;
      defaultBranchRef: {
        target: {
          history: {
            nodes: Array<{
              message: string;
              committedDate: string;
              additions: number;
              deletions: number;
            }>;
          };
        };
      } | null;
      tree: {
        entries: Array<{
          name: string;
          type: string;
        }>;
      } | null;
    }>;
  };
  contributionsCollection: {
    contributionCalendar: {
      totalContributions: number;
      weeks: Array<{
        contributionDays: Array<{
          date: string;
          contributionCount: number;
          weekday: number;
        }>;
      }>;
    };
  };
};

function collectFileNames(
  entries: Array<{ name: string; type: string }> | undefined,
): string[] {
  if (!entries) return [];
  return entries.map((entry) => entry.name.toLowerCase());
}

function detectSignals(haystack: string, signals: string[]) {
  const lower = haystack.toLowerCase();
  return signals.filter((s) => lower.includes(s.toLowerCase()));
}

function mapRepo(node: GraphqlUser["repositories"]["nodes"][number]): RepoSnapshot {
  const fileNames = collectFileNames(node.tree?.entries);
  const readmeText = node.object?.text ?? "";
  const commitMessages =
    node.defaultBranchRef?.target.history.nodes.map((c) => c.message) ?? [];
  const recentCommits =
    node.defaultBranchRef?.target.history.nodes.map((c) => ({
      message: c.message,
      committedDate: c.committedDate,
      additions: c.additions,
      deletions: c.deletions,
    })) ?? [];

  const corpus = [
    node.name,
    node.description ?? "",
    readmeText.slice(0, 8000),
    fileNames.join(" "),
    node.repositoryTopics.nodes.map((t) => t.topic.name).join(" "),
    commitMessages.join(" "),
  ].join("\n");

  const testSignals = detectSignals(corpus, TEST_SIGNALS);
  const documentationSignals = detectSignals(corpus, DOC_SIGNALS);
  const aiSignals = detectSignals(corpus, AI_KEYWORDS);
  const dependencySignals = detectSignals(fileNames.join(" "), [
    "package.json",
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
    "cargo.toml",
    "go.mod",
    "requirements.txt",
    "poetry.lock",
    "gemfile",
    "composer.json",
    "pom.xml",
    "build.gradle",
  ]);

  return {
    id: node.id,
    name: node.name,
    description: node.description,
    url: node.url,
    stargazerCount: node.stargazerCount,
    forkCount: node.forkCount,
    isFork: node.isFork,
    isArchived: node.isArchived,
    primaryLanguage: node.primaryLanguage?.name ?? null,
    languages: node.languages.edges.map((e) => ({
      name: e.node.name,
      size: e.size,
    })),
    topics: node.repositoryTopics.nodes.map((t) => t.topic.name),
    createdAt: node.createdAt,
    updatedAt: node.updatedAt,
    pushedAt: node.pushedAt,
    diskUsage: node.diskUsage,
    hasReadme: Boolean(readmeText.trim()),
    hasTests: testSignals.length > 0,
    testSignals,
    hasDocs: documentationSignals.length > 0 || Boolean(readmeText.trim()),
    documentationSignals,
    aiSignals,
    dependencySignals,
    commitMessages,
    recentCommits,
  };
}

export class GitHubUserNotFoundError extends Error {
  constructor(username: string) {
    super(`GitHub user "${username}" was not found.`);
    this.name = "GitHubUserNotFoundError";
  }
}

export class GitHubRateLimitError extends Error {
  constructor(message = "GitHub API rate limit exceeded. Add a GITHUB_TOKEN.") {
    super(message);
    this.name = "GitHubRateLimitError";
  }
}

export async function fetchGitHubProfile(
  username: string,
): Promise<GitHubProfileData> {
  const key = cacheKey("github", "profile", username);
  const cached = getCached<GitHubProfileData>(key);
  if (cached) return cached;

  try {
    const data = await client()<{
      user: GraphqlUser | null;
      rateLimit: { remaining: number; limit: number; resetAt: string };
    }>(PROFILE_QUERY, { login: username });

    if (!data.user) {
      throw new GitHubUserNotFoundError(username);
    }

    const user = data.user;
    const contributions: ContributionDay[] =
      user.contributionsCollection.contributionCalendar.weeks.flatMap((w) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
          weekday: d.weekday,
        })),
      );

    const repos = user.repositories.nodes
      .filter((r) => !r.isFork)
      .map(mapRepo);

    const profile: GitHubProfileData = {
      login: user.login,
      name: user.name,
      bio: user.bio,
      avatarUrl: user.avatarUrl,
      url: user.url,
      location: user.location,
      company: user.company,
      websiteUrl: user.websiteUrl,
      twitterUsername: user.twitterUsername,
      createdAt: user.createdAt,
      followers: user.followers.totalCount,
      following: user.following.totalCount,
      publicRepos: user.repositories.totalCount,
      totalStars: repos.reduce((sum, r) => sum + r.stargazerCount, 0),
      totalForks: repos.reduce((sum, r) => sum + r.forkCount, 0),
      contributions,
      totalContributions:
        user.contributionsCollection.contributionCalendar.totalContributions,
      repos,
      fetchedAt: new Date().toISOString(),
    };

    setCache(key, profile, CACHE_TTL);
    return profile;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    if (message.includes("Could not resolve to a User")) {
      throw new GitHubUserNotFoundError(username);
    }
    if (
      message.toLowerCase().includes("rate limit") ||
      message.includes("API rate limit exceeded")
    ) {
      throw new GitHubRateLimitError();
    }
    throw error;
  }
}
