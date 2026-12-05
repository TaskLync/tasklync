// lib/email/send.ts
import { siteConfig } from "@/config/site";

interface SendSubmissionEmailParams {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

/** Supplementary notification only. The admin panel is the system of record. */
export async function sendSubmissionEmail({ to, subject, html, text, replyTo }: SendSubmissionEmailParams) {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": process.env.BREVO_API_KEY!,
    },
    body: JSON.stringify({
      sender: {
        email: siteConfig.contact.email.sender,
        name: siteConfig.contact.email.senderName,
      },
      to: [{ email: to }],
      subject,
      textContent: text,
      htmlContent: html,
      ...(replyTo ? { replyTo: { email: replyTo } } : {}),
    }),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(`Brevo API error: ${JSON.stringify(error)}`);
  }
  return res.json();
}