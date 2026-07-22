import { graphql } from "@octokit/graphql";
import { RequestError } from "@octokit/request-error";
import { AI_KEYWORDS, DOC_SIGNALS, TEST_SIGNALS } from "@/lib/constants";
import { cacheKey, getCached, setCache } from "@/lib/cache/memory";
import type {
  ContributionDay,
  GitHubProfileData,
  RepoSnapshot,
} from "@/lib/types";

const CACHE_TTL = 1000 * 60 * 30; // 30 minutes

function getToken() {
  return process.env.GITHUB_TOKEN?.trim().replace(/^["']|["']$/g, "") || "";
}

function client() {
  const token = getToken();
  return graphql.defaults({
    headers: token
      ? {
          authorization: `Bearer ${token}`,
        }
      : {},
  });
}

/** Light query — profile, contributions, repo metadata (no README/commits) */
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
      first: 40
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
        object(expression: "HEAD:") {
          ... on Tree {
            entries { name type }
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
}
`;

/** Heavier details for a handful of repos only */
const REPO_DETAILS_QUERY = `
query($owner: String!, $name: String!) {
  repository(owner: $owner, name: $name) {
    name
    object(expression: "HEAD:README.md") {
      ... on Blob { text }
    }
    defaultBranchRef {
      target {
        ... on Commit {
          history(first: 15) {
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
  }
}
`;

type RepoNode = {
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
  object: { entries?: Array<{ name: string; type: string }> } | null;
};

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
    nodes: RepoNode[];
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

type RepoDetails = {
  name: string;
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

function mapRepo(
  node: RepoNode,
  details?: RepoDetails | null,
): RepoSnapshot {
  const fileNames = collectFileNames(node.object?.entries);
  const readmeText = details?.object?.text ?? "";
  const hasReadmeFile = fileNames.some((n) => n.startsWith("readme"));
  const commitMessages =
    details?.defaultBranchRef?.target.history.nodes.map((c) => c.message) ?? [];
  const recentCommits =
    details?.defaultBranchRef?.target.history.nodes.map((c) => ({
      message: c.message,
      committedDate: c.committedDate,
      additions: c.additions,
      deletions: c.deletions,
    })) ?? [];

  const corpus = [
    node.name,
    node.description ?? "",
    readmeText.slice(0, 4000),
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

  const hasReadme = Boolean(readmeText.trim()) || hasReadmeFile;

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
    hasReadme,
    hasTests: testSignals.length > 0,
    testSignals,
    hasDocs: documentationSignals.length > 0 || hasReadme,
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

export class GitHubApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GitHubApiError";
  }
}

function friendlyGithubError(error: unknown): Error {
  if (error instanceof GitHubUserNotFoundError) return error;
  if (error instanceof GitHubRateLimitError) return error;
  if (error instanceof GitHubApiError) return error;

  const status =
    error instanceof RequestError
      ? error.status
      : typeof error === "object" &&
          error !== null &&
          "status" in error &&
          typeof (error as { status: unknown }).status === "number"
        ? (error as { status: number }).status
        : undefined;

  const message = error instanceof Error ? error.message : String(error);

  if (message.includes("Could not resolve to a User")) {
    return new GitHubUserNotFoundError("unknown");
  }
  if (
    message.toLowerCase().includes("rate limit") ||
    message.includes("API rate limit exceeded") ||
    status === 403
  ) {
    return new GitHubRateLimitError();
  }
  if (status === 401) {
    return new GitHubApiError(
      "GitHub rejected your token. Check GITHUB_TOKEN in .env.local and restart the server.",
    );
  }
  if (status === 502 || status === 503 || status === 504 || /<\/?html/i.test(message)) {
    return new GitHubApiError(
      "GitHub briefly failed (bad gateway / timeout). Please retry in a few seconds.",
    );
  }
  if (/bad credentials/i.test(message)) {
    return new GitHubApiError(
      "Invalid GITHUB_TOKEN. Generate a new classic PAT and update .env.local.",
    );
  }

  return new GitHubApiError(
    "Could not reach the GitHub API. Check your token and network, then retry.",
  );
}

async function withRetry<T>(fn: () => Promise<T>, attempts = 3): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      const status =
        error instanceof RequestError
          ? error.status
          : typeof error === "object" &&
              error !== null &&
              "status" in error &&
              typeof (error as { status: unknown }).status === "number"
            ? (error as { status: number }).status
            : undefined;
      const retryable = status === 502 || status === 503 || status === 504;
      if (!retryable || i === attempts - 1) throw error;
      await new Promise((r) => setTimeout(r, 600 * (i + 1)));
    }
  }
  throw lastError;
}

async function mapPool<T, R>(
  items: T[],
  concurrency: number,
  mapper: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;

  async function worker() {
    while (next < items.length) {
      const index = next++;
      results[index] = await mapper(items[index], index);
    }
  }

  const workers = Array.from(
    { length: Math.min(concurrency, Math.max(items.length, 1)) },
    () => worker(),
  );
  await Promise.all(workers);
  return results;
}

async function fetchRepoDetails(
  owner: string,
  name: string,
): Promise<RepoDetails | null> {
  try {
    const data = await withRetry(() =>
      client()<{ repository: RepoDetails | null }>(REPO_DETAILS_QUERY, {
        owner,
        name,
      }),
    );
    return data.repository;
  } catch {
    return null;
  }
}

export async function fetchGitHubProfile(
  username: string,
): Promise<GitHubProfileData> {
  const key = cacheKey("github", "profile", username);
  const cached = getCached<GitHubProfileData>(key);
  if (cached) return cached;

  try {
    const data = await withRetry(() =>
      client()<{ user: GraphqlUser | null }>(PROFILE_QUERY, { login: username }),
    );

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

    const ownedRepos = user.repositories.nodes.filter((r) => !r.isFork);

    // Parallel fetch with bounded concurrency (faster + fewer 502s)
    const detailTargets = ownedRepos.slice(0, 10);
    const detailsList = await mapPool(detailTargets, 4, (repo) =>
      fetchRepoDetails(user.login, repo.name),
    );
    const detailsByName = new Map(
      detailTargets.map((repo, i) => [repo.name, detailsList[i]]),
    );

    const repos = ownedRepos.map((repo) =>
      mapRepo(repo, detailsByName.get(repo.name) ?? null),
    );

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
    const mapped = friendlyGithubError(error);
    if (mapped instanceof GitHubUserNotFoundError) {
      throw new GitHubUserNotFoundError(username);
    }
    throw mapped;
  }
}
