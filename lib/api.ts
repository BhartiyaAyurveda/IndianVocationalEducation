import { NextResponse } from "next/server";
import type { z } from "zod";

export const ok = (data: object = {}) => NextResponse.json({ ok: true, ...data });
export const fail = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });
export const unauthorized = () => fail("Please sign in again.", 401);

/** Parses a JSON body with a zod schema; returns the data or a 400 response with the first problem. */
export async function parseBody<T extends z.ZodType>(
  req: Request,
  schema: T,
): Promise<{ data: z.infer<T>; error?: undefined } | { data?: undefined; error: NextResponse }> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return { error: fail("Invalid request.") };
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = issue.path.join(".");
    return { error: fail(field ? `${field}: ${issue.message}` : issue.message) };
  }
  return { data: parsed.data };
}

/** Logs a database error and returns a generic 500 (details stay in the server log). */
export function dbFail(context: string, error: { message: string } | null) {
  console.error(`[db] ${context}:`, error?.message);
  return fail("Something went wrong. Please try again.", 500);
}

/** Small per-IP limiter for public lookups. Per server instance; enough to slow down guessing. */
const hits = new Map<string, { count: number; reset: number }>();
export function rateLimited(req: Request, bucket: string, max = 20, windowMs = 10 * 60_000): boolean {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const h = hits.get(key);
  if (!h || h.reset < now) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  h.count += 1;
  return h.count > max;
}
