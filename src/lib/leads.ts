import "server-only";
import { createHash } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { z } from "zod";
import { SUPABASE_URL } from "./config";

const WINDOW_SECONDS = 600;
const MAX_PER_WINDOW = 5;
const memory = new Map<string, number[]>();

const serviceClient = () =>
  SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
    ? createClient(SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
    : null;

async function allowed(key: string) {
  const db = serviceClient();
  if (db) {
    const { data, error } = await db.rpc("hit_rate_limit", { p_key: key, p_max: MAX_PER_WINDOW, p_window_seconds: WINDOW_SECONDS });
    if (!error) return Boolean(data);
    console.error("Rate limit check failed:", error.message);
  }
  // Per-instance fallback
  const now = Date.now();
  if (memory.size > 5000) memory.clear();
  const hits = (memory.get(key) ?? []).filter((t) => now - t < WINDOW_SECONDS * 1000);
  hits.push(now);
  memory.set(key, hits);
  return hits.length <= MAX_PER_WINDOW;
}

async function notify(subject: string, row: Record<string, string>) {
  const { RESEND_API_KEY: key, LEAD_NOTIFY_TO: to, LEAD_NOTIFY_FROM: from } = process.env;
  if (!key || !to) return console.warn("Email alert skipped: RESEND_API_KEY or LEAD_NOTIFY_TO is not set.");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: from || "SANCITY HOMES Website <onboarding@resend.dev>",
        to: to.split(",").map((s) => s.trim()),
        subject,
        text: Object.entries(row).map(([k, v]) => `${k}: ${v || "-"}`).join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Email alert failed with status", res.status);
  } catch (err) {
    console.error("Email alert failed:", err instanceof Error ? err.message : err);
  }
}

const fail = (message: string, status: number, errors?: Record<string, string>) =>
  NextResponse.json({ message, errors }, { status });

export async function handleLead<S extends z.ZodType<{ website: string; elapsedMs: number; consent: string }>>(
  req: Request,
  opts: { schema: S; table: "inquiries" | "site_visits"; subject: string; success: string; toRow: (d: z.infer<S>) => Record<string, string> },
) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  let originHost = "";
  try { originHost = origin ? new URL(origin).host : ""; } catch { /* rejected below */ }
  if (origin && originHost !== host) return fail("Request not allowed.", 403);
  if (!req.headers.get("content-type")?.includes("application/json")) return fail("Unsupported request.", 415);

  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const key = createHash("sha256").update(`${process.env.RATE_LIMIT_SALT ?? "salt"}:${opts.table}:${ip}`).digest("hex");
  if (!(await allowed(key))) return fail("Too many requests. Please try again in 10 minutes, or call us.", 429);

  const text = await req.text();
  if (text.length > 5000) return fail("Request is too large.", 413);
  let body: unknown;
  try { body = JSON.parse(text); } catch { return fail("Invalid request.", 400); }

  const parsed = opts.schema.safeParse(body);
  if (!parsed.success) {
    const errors = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    return fail("Please correct the highlighted fields.", 422, errors);
  }
  const data = parsed.data;
  // Bots: claim success, store nothing.
  if (data.website || data.elapsedMs < 2000) {
    if (data.website) return NextResponse.json({ message: opts.success });
    return fail("That was very quick. Please check your details and submit again.", 400);
  }

  const row = opts.toRow(data);
  const db = serviceClient();
  if (db) {
    const { error } = await db.from(opts.table).insert(row);
    if (error) {
      console.error(`Could not save to ${opts.table}:`, error.message);
      return fail("We could not save your request. Please call or WhatsApp us.", 500);
    }
  } else if (process.env.NODE_ENV === "development") {
    await mkdir(".data", { recursive: true });
    await appendFile(`.data/${opts.table}.jsonl`, JSON.stringify({ ...row, at: new Date().toISOString() }) + "\n");
  } else {
    // Never pretend a lead was received when there is nowhere to keep it.
    return fail("Online enquiries are not set up yet. Please call or WhatsApp us.", 503);
  }
  await notify(opts.subject, row);
  return NextResponse.json({ message: opts.success });
}
