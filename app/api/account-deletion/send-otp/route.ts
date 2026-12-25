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

const sendOtpBodySchema = z.object({
  phone: z.string().min(1, "Phone number is required"),
  role: z.enum(["user", "worker"]),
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

  const parsed = sendOtpBodySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: "Please select an account type and enter a valid phone number." },
      { status: 400 },
    );
  }

  const phone = normalizePkPhone(parsed.data.phone);
  if (!isValidPkPhone(phone)) {
    return NextResponse.json(
      {
        success: false,
        code: "INVALID_PHONE",
        message: "Please enter a valid Pakistani mobile number (e.g., 0300 1234567 or +923001234567).",
      },
      { status: 400 },
    );
  }

  const ip = getClientIP(req);
  const rl = await checkDeletionRateLimit(`send:${ip}`);
  if (!rl.allowed) {
    return NextResponse.json(
      {
        success: false,
        code: "RATE_LIMITED",
        message: "Too many requests from your connection. Please wait a few minutes and try again.",
      },
      { status: 429, headers: rl.retryAfterSec ? { "Retry-After": String(rl.retryAfterSec) } : undefined },
    );
  }

  const apiBase = getApiBaseUrl();
  try {
    const upstream = await fetch(`${apiBase}/auth/otp/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ phone }),
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });

    const data = await upstream.json().catch(() => null);
    if (!upstream.ok) {
      return NextResponse.json(
        {
          success: false,
          code: extractErrorCode(data),
          message: extractErrorMessage(data, "Could not send the verification code right now. Please try again."),
        },
        { status: upstream.status },
      );
    }

    const expiresIn =
      data && typeof data === "object" && typeof (data as Record<string, unknown>).expiresIn === "number"
        ? (data as Record<string, unknown>).expiresIn
        : 120;

    return NextResponse.json({
      success: true,
      expiresIn,
      phone,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        code: "UPSTREAM_UNAVAILABLE",
        message: "Unable to reach the TaskLync verification service right now. Please try again shortly.",
      },
      { status: 503 },
    );
  }
}
