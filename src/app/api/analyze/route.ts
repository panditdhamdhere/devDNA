import { NextResponse } from "next/server";
import { generateDeveloperDna } from "@/lib/dna/generate";
import {
  GitHubRateLimitError,
  GitHubUserNotFoundError,
} from "@/lib/github/client";
import { rateLimit } from "@/lib/cache/memory";
import { safeUsername } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = safeUsername(searchParams.get("username") ?? "");

  if (!username) {
    return NextResponse.json(
      { error: "Missing username query parameter." },
      { status: 400 },
    );
  }

  const limit = rateLimit(`api:analyze:${username}`, 20, 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Rate limit exceeded." },
      {
        status: 429,
        headers: {
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(limit.resetAt),
        },
      },
    );
  }

  try {
    const data = await generateDeveloperDna(username);
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "s-maxage=1800, stale-while-revalidate=3600",
        "X-RateLimit-Remaining": String(limit.remaining),
      },
    });
  } catch (error) {
    if (error instanceof GitHubUserNotFoundError) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    if (error instanceof GitHubRateLimitError) {
      return NextResponse.json({ error: error.message }, { status: 429 });
    }
    console.error(error);
    return NextResponse.json(
      { error: "Failed to analyze GitHub profile." },
      { status: 500 },
    );
  }
}
