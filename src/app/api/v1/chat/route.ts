import { z } from "zod";

import { askAssistant } from "@/server/modules/chat/chat.service";

export const maxDuration = 30;

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().trim().min(1).max(4000),
      }),
    )
    .min(1)
    .max(9)
    .refine((m) => m[0]?.role === "user" && m.at(-1)?.role === "user")
    .refine((m) => m.every((x) => x.role === "assistant" || x.text.length <= 500)),
});

/* Per-visitor limits protect the free Gemini quota. Counters live in memory, so
   on serverless hosting each instance has its own: best effort, not exact. */
const WINDOWS = [
  { ms: 60_000, limit: 8 },
  { ms: 24 * 60 * 60_000, limit: 50 },
];
const hits = new Map<string, { count: number; resetAt: number }>();

function isLimited(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 10_000) {
    for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key);
  }
  let limited = false;
  for (const { ms, limit } of WINDOWS) {
    const key = `${ms}:${ip}`;
    let entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + ms };
      hits.set(key, entry);
    }
    entry.count += 1;
    if (entry.count > limit) limited = true;
  }
  return limited;
}

/* Gemini's terms allow only the paid plan for visitors in the EEA, the UK and
   Switzerland. Remove this check after enabling billing. The country header is
   set by Vercel. */
const PAID_PLAN_ONLY = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" "),
);

const fail = (code: "bad_request" | "limited" | "unavailable", status: number) =>
  Response.json({ code }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) {
    return fail("bad_request", 403);
  }
  if (PAID_PLAN_ONLY.has(request.headers.get("x-vercel-ip-country") ?? "")) {
    return fail("unavailable", 503);
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail("bad_request", 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isLimited(ip)) return fail("limited", 429);

  const reply = await askAssistant(parsed.data.messages);
  return reply ? Response.json({ reply }) : fail("unavailable", 503);
}
