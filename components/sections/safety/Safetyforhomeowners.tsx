"use client";

import { UserCheck, Eye, PhoneCall, Lock, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

// Text lives in messages: homeownerSafety.tips.<id>
// `link` tips have a "link" message and open the homeowner guide; the others have no link.
const tips = [
  { id: "verify",  Icon: UserCheck, hasLink: true },
  { id: "present", Icon: Eye,       hasLink: false },
  { id: "stop",    Icon: PhoneCall, hasLink: true },
  { id: "payments", Icon: Lock,     hasLink: false },
] as const;

const GUIDE_HREF = "/blog/practical-safety-guide-for-homeowners";

export default function SafetyForHomeowners() {
  const t = useTranslations("homeownerSafety");

  return (
    <section className="bg-[#F7F7F5] py-18">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 mb-4 font-['Poppins'] text-[#1F6F5F] uppercase text-[11px] font-semibold tracking-[0.12em]">
            {t("eyebrow")}
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2
              className="font-['Fredoka'] text-[#0D1F1C] font-bold leading-[1.05] tracking-[-0.02em]"
              style={{ fontSize: "clamp(1.9rem, 3vw, 2.6rem)" }}
            >
              {t("headingLine1")}<br className="hidden lg:block" /> {t("headingLine2")}
            </h2>
            <p className="font-['Poppins'] text-[rgba(13,31,28,0.5)] text-[15px] leading-[1.65] max-w-xs">
              {t("subtitle")}
            </p>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Tips — spans 2 cols */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tips.map((tip) => {
              const Icon = tip.Icon;
              return (
                <div
                  key={tip.id}
                  className="bg-white border border-[rgba(13,31,28,0.08)] rounded-2xl p-6 flex flex-col gap-4"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center border border-[rgba(31,111,95,0.15)]"
                    style={{ background: "rgba(31,111,95,0.07)" }}
                  >
                    <Icon size={16} strokeWidth={1.75} color="#1F6F5F" />
                  </div>
                  <div>
                    <div className="font-['Fredoka'] text-[#0D1F1C] font-semibold text-[15px] leading-snug tracking-[-0.02em] mb-1.5">
                      {t(`tips.${tip.id}.title`)}
                    </div>
                    <p className="font-['Poppins'] text-[13px] text-[rgba(13,31,28,0.52)] leading-[1.65]">
                      {t(`tips.${tip.id}.body`)}
                    </p>
                  </div>
                  {tip.hasLink && (
                    <Link
                      href={GUIDE_HREF}
                      className="mt-auto flex items-center gap-1.5 font-['Poppins'] text-[#1F6F5F] text-[12px] font-semibold group"
                    >
                      {t(`tips.${tip.id}.link`)}
                      <ArrowUpRight
                        size={13}
                        strokeWidth={2}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right — portrait image */}
          <div className="relative rounded-2xl overflow-hidden min-h-[420px] lg:min-h-0">
            <img
              src="/images/safety/tasklync-homeowner-reading-safety-guide.avif"
              alt={t("imageAlt")}
              className="absolute inset-0 w-full h-full object-cover object-center"
              loading="lazy"
            />

            {/* Subtle top fade */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/20 to-transparent" />

            {/* Bottom vignette + link */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 px-5 pb-5">
              <Link
                href={GUIDE_HREF}
                className="pointer-events-auto inline-flex items-center gap-1.5 font-['Poppins'] text-white text-[12px] font-semibold group"
              >
                {t("fullGuide")}
                <ArrowUpRight
                  size={13}
                  strokeWidth={2}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}