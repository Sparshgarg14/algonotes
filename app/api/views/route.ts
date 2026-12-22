import { NextResponse } from "next/server";
import { ViewCounter } from "@/lib/views/ViewCounter";

const views = ViewCounter.fromEnv();

/** Runs a counter operation for `?slug=...` and wraps the result as JSON. */
async function respondWithCount(request: Request, operation: (slug: string) => Promise<number>) {
  try {
    const slug = new URL(request.url).searchParams.get("slug");
    if (!slug) throw new Error("Missing slug parameter");
    return NextResponse.json({ count: await operation(slug) });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}

export async function GET(request: Request) {
  return respondWithCount(request, (slug) => views.get(slug));
}

export async function POST(request: Request) {
  return respondWithCount(request, (slug) => views.increment(slug));
}
