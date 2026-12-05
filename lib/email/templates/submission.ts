// lib/email/templates/submission.ts
import { siteConfig } from "@/config/site";

export interface SubmissionRow {
  label: string;
  value: string;
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildSubmissionText(formTitle: string, rows: SubmissionRow[]): string {
  return [
    `New submission: ${formTitle}`,
    "",
    ...rows.map((r) => `${r.label}: ${r.value}`),
    "",
    "Manage this submission in the TaskLync admin panel (Support Inbox / Careers).",
    `Sent from ${siteConfig.url}`,
  ].join("\n");
}

export function buildSubmissionHtml(formTitle: string, rows: SubmissionRow[]): string {
  const body = rows
    .map(
      (r) => `<tr>
  <td style="padding:12px 16px;background:#F7F7F5;border-bottom:1px solid rgba(31,111,95,0.08);width:180px;font-size:11px;font-weight:600;color:rgba(13,31,28,0.6);text-transform:uppercase;letter-spacing:0.08em;">${esc(r.label)}</td>
  <td style="padding:12px 16px;border-bottom:1px solid rgba(31,111,95,0.08);font-size:14px;color:#0D1F1C;line-height:1.6;white-space:pre-wrap;">${esc(r.value)}</td>
</tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(formTitle)}</title></head>
<body style="margin:0;padding:0;background:#F7F7F5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:48px 24px;">
<table width="100%" style="max-width:600px;" cellpadding="0" cellspacing="0">
  <tr><td style="padding-bottom:24px;"><span style="font-size:20px;font-weight:800;color:#0D1F1C;">Task<span style="color:#1F6F5F;">Lync</span></span></td></tr>
  <tr><td style="background:#fff;border:1px solid rgba(31,111,95,0.12);border-radius:16px;overflow:hidden;">
    <div style="background:#1F6F5F;padding:24px;">
      <p style="margin:0;font-size:11px;color:rgba(255,255,255,0.7);text-transform:uppercase;letter-spacing:0.12em;">New submission</p>
      <h1 style="margin:6px 0 0;font-size:20px;color:#fff;">${esc(formTitle)}</h1>
    </div>
    <table width="100%" cellpadding="0" cellspacing="0" border="0">${body}</table>
    <div style="padding:20px 24px;background:#F7F7F5;font-size:12px;color:rgba(13,31,28,0.5);line-height:1.6;">
      Stored in the admin panel. You do not need to reply from this email to track it.
    </div>
  </td></tr>
</table></td></tr></table></body></html>`;
}