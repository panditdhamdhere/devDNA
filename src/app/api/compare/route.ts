import { NextResponse } from "next/server";
import { compareDevelopers } from "@/lib/dna/generate";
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
  const userA = safeUsername(searchParams.get("a") ?? "");
  const userB = safeUsername(searchParams.get("b") ?? "");

  if (!userA || !userB) {
    return NextResponse.json(
      { error: "Provide a and b username query parameters." },
      { status: 400 },
    );
  }

  const limit = rateLimit(`api:compare:${userA}:${userB}`, 10, 60_000);
  if (!limit.ok) {
    return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  try {
    const data = await compareDevelopers(userA, userB);
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "s-maxage=1800, stale-while-revalidate=3600",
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
      { error: "Failed to compare GitHub profiles." },
      { status: 500 },
    );
  }
}
