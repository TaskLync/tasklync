// app/api/forms/[slug]/submit/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getTranslations } from "next-intl/server";
import { supabaseServer } from "@/lib/supabase";
import { getClientIP } from "@/lib/server/ip";
import { formsRateLimit } from "@/lib/server/rate-limit";
import { getActiveFormBySlug } from "@/lib/forms/server";
import { summarize, validateSubmission, type ValidationMessenger } from "@/lib/forms/fields";
import { sendSubmissionEmail } from "@/lib/email/send";
import { buildSubmissionHtml, buildSubmissionText } from "@/lib/email/templates/submission";
import { siteConfig } from "@/config/site";

const MAX_BODY_BYTES = 50_000;
const MIN_FILL_MS = 1500; // a human cannot fill a form faster than this

const fail = (status: number, error: string, extra: object = {}) =>
  NextResponse.json({ success: false, error, ...extra }, { status });

const cut = (v: string | null, n: number) => (v ? v.slice(0, n) : null);

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
): Promise<NextResponse> {
  try {
    // Server-side translators. The language comes from the tl_lang cookie sent by the browser.
    const tApi = await getTranslations("formApi");
    const tVal = await getTranslations("formValidation");
    const messenger: ValidationMessenger = (code, params) => tVal(code, params);

    const { slug } = await context.params;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 60) return fail(404, tApi("notFound"));

    const ip = getClientIP(req);
    const limit = await formsRateLimit.limit(`${ip}:${slug}`);
    if (!limit.success) return fail(429, tApi("tooMany"));

    const length = Number(req.headers.get("content-length") ?? 0);
    if (length > MAX_BODY_BYTES) return fail(413, tApi("tooLarge"));

    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return fail(400, tApi("invalidRequest"));
    }
    if (!body || typeof body !== "object") return fail(400, tApi("invalidRequest"));

    // Spam: honeypot filled, or submitted impossibly fast. Pretend success, store nothing.
    const honey = typeof body._honey === "string" ? body._honey : "";
    const ts = typeof body._ts === "number" ? body._ts : Number.POSITIVE_INFINITY;
    if (honey || ts < MIN_FILL_MS) return NextResponse.json({ success: true, message: tApi("thanks") });

    const form = await getActiveFormBySlug(slug);
    if (!form) return fail(404, tApi("inactive"));

    const answers =
      body.answers && typeof body.answers === "object" && !Array.isArray(body.answers)
        ? (body.answers as Record<string, unknown>)
        : {};

    const result = validateSubmission(form.fields, answers, messenger);
    if (!result.ok) {
      const first = Object.values(result.errors)[0] ?? tApi("invalidInput");
      return fail(400, first, { fieldErrors: result.errors });
    }

    const s = summarize(form.fields, result.data);
    const labels: Record<string, string> = {};
    for (const f of form.fields) if (result.data[f.name]) labels[f.name] = f.label;

    const { error } = await supabaseServer.from("form_submissions").insert({
      form_id: form.id,
      data: result.data,
      field_labels: labels,
      submitter_name: cut(s.name, 255),
      submitter_email: cut(s.email, 255),
      submitter_phone: cut(s.phone, 50),
      subject: cut(s.subject, 255),
      category: cut(s.category, 100),
      status: "new",
      ip_address: cut(ip, 50),
      user_agent: cut(req.headers.get("user-agent"), 500),
    });

    if (error) {
      // The database is the source of truth: if it fails, tell the user.
      console.error("[api/forms] insert failed:", error.message);
      return fail(500, tApi("saveFailed"));
    }

    // Supplementary email only. Never fails the request.
    // The admin notification email stays in English on purpose: it is read by your team, not by the visitor.
    const to = form.notifyEmail ?? siteConfig.contact.email.hello;
    if (to) {
      const rows = form.fields
        .filter((f) => result.data[f.name])
        .map((f) => ({ label: f.label, value: result.data[f.name] }));
      sendSubmissionEmail({
        to,
        subject: `New submission: ${form.title}`,
        html: buildSubmissionHtml(form.title, rows),
        text: buildSubmissionText(form.title, rows),
        replyTo: s.email ?? undefined,
      }).catch((err) => console.error("[api/forms] email error:", err));
    }

    // successMessage comes from the database, so it is returned as-is.
    return NextResponse.json({ success: true, message: form.successMessage });
  } catch (err) {
    console.error("[api/forms] unexpected error:", err);
    const t = await getTranslations("formApi").catch(() => null);
    return fail(500, t ? t("unexpected") : "An unexpected error occurred. Please try again later.");
  }
}