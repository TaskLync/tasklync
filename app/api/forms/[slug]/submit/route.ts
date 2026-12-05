// app/api/forms/[slug]/submit/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";
import { getClientIP } from "@/lib/server/ip";
import { formsRateLimit } from "@/lib/server/rate-limit";
import { getActiveFormBySlug } from "@/lib/forms/server";
import { summarize, validateSubmission } from "@/lib/forms/fields";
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
    const { slug } = await context.params;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 60) return fail(404, "Form not found");

    const ip = getClientIP(req);
    const limit = await formsRateLimit.limit(`${ip}:${slug}`);
    if (!limit.success) return fail(429, "Too many submissions. Please try again later.");

    const length = Number(req.headers.get("content-length") ?? 0);
    if (length > MAX_BODY_BYTES) return fail(413, "Submission is too large");

    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return fail(400, "Invalid request");
    }
    if (!body || typeof body !== "object") return fail(400, "Invalid request");

    // Spam: honeypot filled, or submitted impossibly fast. Pretend success, store nothing.
    const honey = typeof body._honey === "string" ? body._honey : "";
    const ts = typeof body._ts === "number" ? body._ts : Number.POSITIVE_INFINITY;
    if (honey || ts < MIN_FILL_MS) return NextResponse.json({ success: true, message: "Thank you." });

    const form = await getActiveFormBySlug(slug);
    if (!form) return fail(404, "This form is not accepting submissions right now.");

    const answers =
      body.answers && typeof body.answers === "object" && !Array.isArray(body.answers)
        ? (body.answers as Record<string, unknown>)
        : {};

    const result = validateSubmission(form.fields, answers);
    if (!result.ok) {
      const first = Object.values(result.errors)[0] ?? "Invalid input";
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
      return fail(500, "We could not save your submission. Please try again.");
    }

    // Supplementary email only. Never fails the request.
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

    return NextResponse.json({ success: true, message: form.successMessage });
  } catch (err) {
    console.error("[api/forms] unexpected error:", err);
    return fail(500, "An unexpected error occurred. Please try again later.");
  }
}