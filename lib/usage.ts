// The usage limit: one free review per person, with or without signing in.
// Signing up with Google unlocks that review's change prompts; more reviews
// come with paid plans, which aren't built yet. Each review costs real money, so the count is taken
// before the model is called and given back if the review fails.
//
// Where counts live: Upstash Redis (the Vercel Marketplace "Redis" store) if
// its REST variables are set, which holds across server instances; otherwise
// this server instance's memory plus a signed cookie. The cookie is enough to
// stop a normal visitor; Redis also stops someone who clears cookies.
//
// For a signed-in person, the sign-ups database (lib/db.ts) also keeps their
// count, when it is connected.
//
// If Google sign-in isn't configured, the limit is off so reviews never break.

import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { auth, authConfigured } from "@/auth";
import { addReviewsUsed, reviewsUsed } from "./db";

export const FREE_REVIEWS = 1;
// Free reviews one network address can use, so clearing cookies doesn't
// reset the count, while a shared office or mobile network still gets a few.
const FREE_PER_IP = 3;
const VISITOR_COOKIE = "sl_visitor";
const DAY_SECONDS = 60 * 60 * 24;

import type { Usage } from "./types";
export type { Usage };

// ---------- Store ----------

const redisUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const memory = new Map<string, { n: number; exp: number }>();

async function redis(cmd: (string | number)[]): Promise<unknown> {
  const res = await fetch(redisUrl!, {
    method: "POST",
    headers: { Authorization: `Bearer ${redisToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    signal: AbortSignal.timeout(3000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  return ((await res.json()) as { result: unknown }).result;
}

async function getCount(key: string): Promise<number> {
  if (redisUrl && redisToken) {
    try {
      return Number((await redis(["GET", key])) ?? 0);
    } catch {
      /* fall through to memory */
    }
  }
  const v = memory.get(key);
  return v && v.exp > Date.now() ? v.n : 0;
}

async function addCount(key: string, by: number, ttlSeconds: number): Promise<void> {
  if (redisUrl && redisToken) {
    try {
      await redis(["INCRBY", key, by]);
      await redis(["EXPIRE", key, ttlSeconds]);
      return;
    } catch {
      /* fall through to memory */
    }
  }
  const v = memory.get(key);
  const live = v && v.exp > Date.now() ? v : { n: 0, exp: Date.now() + ttlSeconds * 1000 };
  memory.set(key, { n: Math.max(0, live.n + by), exp: live.exp });
}

// ---------- Identity ----------

const secret = () => process.env.AUTH_SECRET ?? "";
const hash = (s: string) => createHmac("sha256", secret()).update(s).digest("hex").slice(0, 32);

function sign(value: string): string {
  return `${value}.${createHmac("sha256", secret()).update(value).digest("base64url")}`;
}
function unsign(signed: string | undefined): string | null {
  if (!signed) return null;
  const i = signed.lastIndexOf(".");
  if (i < 1) return null;
  const value = signed.slice(0, i);
  const a = Buffer.from(sign(value));
  const b = Buffer.from(signed);
  return a.length === b.length && timingSafeEqual(a, b) ? value : null;
}

function readCookie(req: Request, name: string): string | undefined {
  const raw = req.headers.get("cookie") ?? "";
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return undefined;
}

function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

/** Visitor cookie value: "<id>|<free reviews used>", signed. */
function visitor(req: Request): { id: string; used: number; isNew: boolean } {
  const value = unsign(readCookie(req, VISITOR_COOKIE));
  if (value) {
    const [id, used] = value.split("|");
    if (id) return { id, used: Number(used) || 0, isNew: false };
  }
  return { id: randomUUID(), used: 0, isNew: true };
}

export function visitorCookie(id: string, used: number): string {
  const value = encodeURIComponent(sign(`${id}|${used}`));
  return `${VISITOR_COOKIE}=${value}; Path=/; Max-Age=${DAY_SECONDS * 365}; HttpOnly; Secure; SameSite=Lax`;
}


// ---------- Public API ----------

type Subject =
  | { kind: "off" }
  | { kind: "person"; id: string; cookieUsed: number; keys: string[]; ipKey: string; signedIn: boolean; name: string | null; email: string | null };

async function subject(req: Request): Promise<Subject> {
  if (!authConfigured) return { kind: "off" };
  const session = await auth().catch(() => null);
  const email = session?.user?.email;
  const v = visitor(req);
  const keys = [`sl:v:${hash(v.id)}`];
  // One free review per Google account too, so signing in on a new browser doesn't add one.
  if (email) keys.push(`sl:e:${hash(email.toLowerCase())}`);
  return {
    kind: "person",
    id: v.id,
    cookieUsed: v.used,
    keys,
    ipKey: `sl:ip:${hash(clientIp(req))}`,
    signedIn: Boolean(email),
    name: email ? (session?.user?.name ?? null) : null,
    email: email ?? null,
  };
}

async function usageFor(s: Subject): Promise<Usage> {
  if (s.kind === "off") return { enforced: false, signedIn: false, name: null, remaining: 1, limit: 1 };
  const [ipCount, dbUsed, ...counts] = await Promise.all([
    getCount(s.ipKey),
    s.email ? reviewsUsed(s.email) : Promise.resolve(0),
    ...s.keys.map(getCount),
  ]);
  const used = Math.max(s.cookieUsed, dbUsed, ...counts);
  // A review done before signing in is counted on the person's row too.
  if (s.email && used > dbUsed) await addReviewsUsed(s.email, used - dbUsed);
  const remaining = ipCount >= FREE_PER_IP ? 0 : Math.max(0, FREE_REVIEWS - used);
  return { enforced: true, signedIn: s.signedIn, name: s.name, remaining, limit: FREE_REVIEWS };
}

export async function getUsage(req: Request): Promise<Usage> {
  return usageFor(await subject(req));
}

export type Reservation =
  | { ok: true; usage: Usage; release: () => Promise<void>; setCookie: string | null }
  | { ok: false; usage: Usage; reason: "paid_required" };

/** Take the free review. Call release() if the review fails. */
export async function reserveReview(req: Request): Promise<Reservation> {
  const s = await subject(req);
  const usage = await usageFor(s);
  if (s.kind === "off") return { ok: true, usage, release: async () => {}, setCookie: null };
  if (usage.remaining <= 0) return { ok: false, usage, reason: "paid_required" };
  const year = DAY_SECONDS * 365;
  const keys = [s.ipKey, ...s.keys];
  const email = s.email;
  await Promise.all([...keys.map((k) => addCount(k, 1, year)), email ? addReviewsUsed(email, 1) : null]);
  return {
    ok: true,
    usage: { ...usage, remaining: usage.remaining - 1 },
    release: async () => {
      await Promise.all([...keys.map((k) => addCount(k, -1, year)), email ? addReviewsUsed(email, -1) : null]);
    },
    // The cookie records the free review only once the review succeeds.
    setCookie: visitorCookie(s.id, s.cookieUsed + 1),
  };
}

/** For logs: which allowance a review came from, without who. */
export function usageKind(u: Usage): "off" | "free" | "signed_in" {
  return !u.enforced ? "off" : u.signedIn ? "signed_in" : "free";
}

