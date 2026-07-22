"use server";

import { compareDevelopers, generateDeveloperDna } from "@/lib/dna/generate";
import {
  GitHubApiError,
  GitHubRateLimitError,
  GitHubUserNotFoundError,
} from "@/lib/github/client";
import { rateLimit } from "@/lib/cache/memory";
import { safeUsername } from "@/lib/utils";
import type { CompareResult, DeveloperDnaReport } from "@/lib/types";

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; code?: string };

function mapError(error: unknown): ActionResult<never> {
  if (error instanceof GitHubUserNotFoundError) {
    return { ok: false, error: error.message, code: "NOT_FOUND" };
  }
  if (error instanceof GitHubRateLimitError) {
    return { ok: false, error: error.message, code: "RATE_LIMIT" };
  }
  if (error instanceof GitHubApiError) {
    return { ok: false, error: error.message, code: "GITHUB_API" };
  }
  if (error instanceof Error) {
    const msg = /<\/?html/i.test(error.message)
      ? "GitHub briefly failed. Please retry in a few seconds."
      : error.message;
    return { ok: false, error: msg, code: "ERROR" };
  }
  return { ok: false, error: "Something went wrong.", code: "ERROR" };
}

export async function analyzeDnaAction(
  username: string,
): Promise<ActionResult<DeveloperDnaReport>> {
  const cleaned = safeUsername(username);
  const limit = rateLimit(`analyze:${cleaned || "anon"}`, 10, 60_000);
  if (!limit.ok) {
    return {
      ok: false,
      error: "Too many requests. Please wait a minute and try again.",
      code: "RATE_LIMIT",
    };
  }

  try {
    const data = await generateDeveloperDna(cleaned);
    return { ok: true, data };
  } catch (error) {
    return mapError(error);
  }
}

export async function compareDnaAction(
  userA: string,
  userB: string,
): Promise<ActionResult<CompareResult>> {
  const a = safeUsername(userA);
  const b = safeUsername(userB);
  const limit = rateLimit(`compare:${a}:${b}`, 6, 60_000);
  if (!limit.ok) {
    return {
      ok: false,
      error: "Too many compare requests. Please wait a minute.",
      code: "RATE_LIMIT",
    };
  }
  if (!a || !b) {
    return { ok: false, error: "Enter two GitHub usernames.", code: "VALIDATION" };
  }
  if (a.toLowerCase() === b.toLowerCase()) {
    return {
      ok: false,
      error: "Pick two different developers to compare.",
      code: "VALIDATION",
    };
  }

  try {
    const data = await compareDevelopers(a, b);
    return { ok: true, data };
  } catch (error) {
    return mapError(error);
  }
}
