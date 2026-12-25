import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getClientIP } from "@/lib/server/ip";
import {
  checkDeletionRateLimit,
  extractErrorCode,
  extractErrorMessage,
  getApiBaseUrl,
  isValidPkPhone,
  normalizePkPhone,
} from "@/lib/server/deletion-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const confirmSchema = z.object({
  phone: z.string().min(1),
  role: z.enum(["user", "worker"]),
  otp: z.string().regex(/^\d{6}$/, "Please enter the 6-digit verification code."),
  confirmText: z.literal("DELETE"),
  acknowledged: z.literal(true),
});

export async function POST(req: NextRequest) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = confirmSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        code: "VALIDATION_ERROR",
        message: "Please enter the 6-digit code, confirm the notice, and type DELETE.",
      },
      { status: 400 },
    );
  }

  const phone = normalizePkPhone(parsed.data.phone);
  if (!isValidPkPhone(phone)) {
    return NextResponse.json(
      { success: false, code: "INVALID_PHONE", message: "Invalid Pakistani phone number." },
      { status: 400 },
    );
  }

  const ip = getClientIP(req);
  const rl = await checkDeletionRateLimit(`confirm:${ip}`);
  if (!rl.allowed) {
    return NextResponse.json(
      {
        success: false,
        code: "RATE_LIMITED",
        message: "Too many deletion attempts. Please wait a few minutes and try again.",
      },
      { status: 429, headers: rl.retryAfterSec ? { "Retry-After": String(rl.retryAfterSec) } : undefined },
    );
  }

  const apiBase = getApiBaseUrl();
  const { role, otp } = parsed.data;
  let accessToken: string | null = null;

  try {
    // 1. Verify OTP strictly on the server (never return tokens to the browser).
    const verifyRes = await fetch(`${apiBase}/auth/otp/verify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ phone, otp, role }),
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });

    const verifyBody = await verifyRes.json().catch(() => null);
    if (!verifyRes.ok) {
      return NextResponse.json(
        {
          success: false,
          code: extractErrorCode(verifyBody),
          message: extractErrorMessage(verifyBody, "Verification code is invalid or expired."),
        },
        { status: verifyRes.status },
      );
    }

    const tokenCandidate =
      verifyBody && typeof verifyBody === "object"
        ? (verifyBody as Record<string, unknown>).accessToken
        : null;
    if (typeof tokenCandidate !== "string" || !tokenCandidate) {
      return NextResponse.json(
        {
          success: false,
          code: "VERIFY_FAILED",
          message: "Could not complete phone verification. Please try again.",
        },
        { status: 502 },
      );
    }
    accessToken = tokenCandidate;

    // 2. Delete the verified account immediately using the short-lived server-held token.
    const deletePath = role === "worker" ? "/workers/me" : "/users/me";
    const deleteRes = await fetch(`${apiBase}${deletePath}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: role === "user" ? JSON.stringify({ confirmation: "DELETE" }) : undefined,
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });

    const deleteBody = await deleteRes.json().catch(() => null);
    if (!deleteRes.ok) {
      const code = extractErrorCode(deleteBody);
      const fallback =
        deleteRes.status === 409 || code === "ACTIVE_BOOKINGS"
          ? "You have active bookings. Please complete or cancel them before deleting your account."
          : "We could not delete your account right now. Please try again or email privacy@tasklync.pk.";
      return NextResponse.json(
        {
          success: false,
          code,
          message: extractErrorMessage(deleteBody, fallback),
        },
        { status: deleteRes.status },
      );
    }

    return NextResponse.json({
      success: true,
      role,
      deletedAt: new Date().toISOString(),
      message:
        role === "worker"
          ? "Your TaskLync Worker account has been deactivated and scheduled for deletion."
          : "Your TaskLync Customer account has been deactivated and scheduled for deletion.",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        code: "UPSTREAM_UNAVAILABLE",
        message: "Unable to complete your request right now. Please try again shortly or email privacy@tasklync.pk.",
      },
      { status: 503 },
    );
  } finally {
    // 3. Always revoke the ephemeral session created for this web deletion request.
    if (accessToken) {
      await fetch(`${apiBase}/auth/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(5000),
        cache: "no-store",
      }).catch(() => undefined);
    }
  }
}
