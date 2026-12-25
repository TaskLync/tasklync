// lib/server/deletion-api.ts
// Server-only helper for TaskLync's public account deletion flow.
// Keeps all OTP verification tokens strictly on the server (never exposed to browser JS).

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type AccountRole = "user" | "worker";

const PK_MOBILE_E164 = /^\+923\d{9}$/;

export function getApiBaseUrl(): string {
  const raw =
    process.env.TASKLYNC_API_URL ||
    process.env.API_BASE_URL ||
    "https://api.tasklync.pk/api/v1";
  const trimmed = raw.trim().replace(/\/+$/, "");
  return trimmed.endsWith("/api/v1") ? trimmed : `${trimmed}/api/v1`;
}

/**
 * Normalizes Pakistani mobile formats to E.164 (+923XXXXXXXXX).
 */
export function normalizePkPhone(input: string): string {
  let p = String(input || "").trim().replace(/[\s\-().]/g, "");
  if (p.startsWith("00")) p = "+" + p.slice(2);
  if (/^03\d{9}$/.test(p)) p = "+92" + p.slice(1);
  else if (/^92\d{10}$/.test(p)) p = "+" + p;
  else if (/^3\d{9}$/.test(p)) p = "+92" + p;
  return p;
}

export function isValidPkPhone(phone: string): boolean {
  return PK_MOBILE_E164.test(phone);
}

let cachedLimiter: Ratelimit | null | undefined;

function getDeletionLimiter(): Ratelimit | null {
  if (cachedLimiter !== undefined) return cachedLimiter;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    cachedLimiter = null;
    return null;
  }
  try {
    cachedLimiter = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(10, "15 m"),
      analytics: false,
      prefix: "tl_rl_acct_delete",
    });
  } catch {
    cachedLimiter = null;
  }
  return cachedLimiter;
}

/**
 * Optional edge IP rate limit (the backend auth-service enforces its own strict Redis
 * IP, cooldown, hourly phone, and global OTP limits as well).
 */
export async function checkDeletionRateLimit(key: string): Promise<{ allowed: boolean; retryAfterSec?: number }> {
  const limiter = getDeletionLimiter();
  if (!limiter) return { allowed: true };
  try {
    const res = await limiter.limit(key);
    if (!res.success) {
      const retryAfterSec = Math.max(1, Math.ceil((res.reset - Date.now()) / 1000));
      return { allowed: false, retryAfterSec };
    }
    return { allowed: true };
  } catch {
    // Backend auth-service still enforces strict Redis-backed fail-closed limits.
    return { allowed: true };
  }
}

export function extractErrorMessage(body: unknown, fallback: string): string {
  if (!body || typeof body !== "object") return fallback;
  const b = body as Record<string, unknown>;
  if (typeof b.message === "string" && b.message.trim()) return b.message.trim();
  if (b.error && typeof b.error === "object") {
    const e = b.error as Record<string, unknown>;
    if (typeof e.message === "string" && e.message.trim()) return e.message.trim();
  }
  return fallback;
}

export function extractErrorCode(body: unknown): string | undefined {
  if (!body || typeof body !== "object") return undefined;
  const b = body as Record<string, unknown>;
  if (typeof b.code === "string" && b.code.trim()) return b.code.trim();
  if (b.error && typeof b.error === "object") {
    const e = b.error as Record<string, unknown>;
    if (typeof e.code === "string" && e.code.trim()) return e.code.trim();
  }
  return undefined;
}
