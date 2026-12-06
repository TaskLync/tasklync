// components/sections/LaunchCTA.tsx
"use client";

import { useTranslations } from "next-intl";
import { DownloadButtons } from "@/components/download/DownloadButtons";
import { AvailabilityNotice } from "@/components/site/AvailabilityNotice";
import { useSiteConfig } from "@/components/site/SiteConfigProvider";

export default function LaunchCTA() {
  const t = useTranslations("launchCta");
  // launch.headline / launch.subheadline come from the admin-managed database,
  // so they are intentionally NOT translated.
  const { launch } = useSiteConfig();

  return (
    <section id="download" className="relative overflow-hidden bg-[#F7F7F5] py-16 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(13,31,28,0.055) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">
        <div className="mb-10 max-w-2xl">
          <div className="mb-4 font-['Poppins'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F6F5F]">
            {launch.headline}
          </div>
          <h2
            className="font-['Fredoka'] font-bold leading-[1.05] tracking-[-0.025em] text-[#0D1F1C]"
            style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
          >
            {t("headingPre")}{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(100deg,#1F6F5F 0%,#2FA084 60%,#6FCF97 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t("headingEm")}
            </span>
          </h2>
          <p className="mt-4 font-['Poppins'] text-[15px] leading-[1.75] text-[rgba(13,31,28,0.5)]">
            {launch.subheadline}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-[20px] border border-black/[0.07] bg-white p-8">
            <p className="font-['Poppins'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F6F5F]">{t("customersEyebrow")}</p>
            <h3 className="mt-2 font-['Fredoka'] text-[1.5rem] font-bold text-[#0D1F1C]">{t("customerApp")}</h3>
            <p className="mb-6 mt-2 font-['Poppins'] text-[13.5px] leading-[1.7] text-[rgba(13,31,28,0.5)]">
              {t("customerBody")}
            </p>
            <DownloadButtons audience="customer" />
          </div>

          <div className="rounded-[20px] border border-black/[0.07] bg-white p-8">
            <p className="font-['Poppins'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F6F5F]">{t("professionalsEyebrow")}</p>
            <h3 className="mt-2 font-['Fredoka'] text-[1.5rem] font-bold text-[#0D1F1C]">{t("workerApp")}</h3>
            <p className="mb-6 mt-2 font-['Poppins'] text-[13.5px] leading-[1.7] text-[rgba(13,31,28,0.5)]">
              {t("workerBody")}{" "}
            </p>
            <DownloadButtons audience="worker" />
          </div>
        </div>

        <div className="mt-6">
          <AvailabilityNotice variant="inline" />
        </div>
      </div>
    </section>
  );
}