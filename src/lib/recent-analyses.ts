const STORAGE_KEY = "devdna:recent";
const MAX_RECENT = 8;

export type RecentAnalysis = {
  login: string;
  avatarUrl: string;
  developerType: string;
  powerLevel: number;
  viewedAt: string;
};

export function getRecentAnalyses(): RecentAnalysis[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as RecentAnalysis[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function rememberAnalysis(
  entry: Omit<RecentAnalysis, "viewedAt">,
) {
  if (typeof window === "undefined") return;
  try {
    const next: RecentAnalysis = {
      ...entry,
      viewedAt: new Date().toISOString(),
    };
    const existing = getRecentAnalyses().filter(
      (item) => item.login.toLowerCase() !== entry.login.toLowerCase(),
    );
    const updated = [next, ...existing].slice(0, MAX_RECENT);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore quota / private mode
  }
}

export function clearRecentAnalyses() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
