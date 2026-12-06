// components/blog/AppDownloadBlock.tsx  (replaces NewsletterBlock, which posted to the waitlist API)
"use client";

import { useTranslations } from "next-intl";
import { DownloadButtons } from "@/components/download/DownloadButtons";
import { AvailabilityNotice } from "@/components/site/AvailabilityNotice";

export function AppDownloadBlock() {
  const t = useTranslations("blogDownload");

  return (
    <div
      className="my-4 rounded-3xl border bg-white p-8 sm:p-12"
      style={{ borderColor: "rgba(31,111,95,0.12)", boxShadow: "0 4px 32px rgba(13,31,28,0.06)" }}
    >
      <div className="mx-auto max-w-xl text-center">
        <p className="mb-3 font-['Poppins'] text-[11px] font-bold uppercase tracking-[0.12em] text-[#1F6F5F]">
          {t("eyebrow")}
        </p>
        <h3
          className="mb-3 font-['Fredoka'] font-bold tracking-tight text-[#0D1F1C]"
          style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)" }}
        >
          {t("heading")}
        </h3>
        <p className="mb-6 font-['Poppins'] text-[14px] leading-[1.7] text-[rgba(13,31,28,0.48)]">
          {t("body")}
        </p>
        <div className="flex justify-center">
          <DownloadButtons audience="customer" />
        </div>
        <div className="mt-6 text-left">
          <AvailabilityNotice variant="inline" />
        </div>
      </div>
    </div>
  );
}