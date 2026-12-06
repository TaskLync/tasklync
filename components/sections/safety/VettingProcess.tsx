"use client";

import {
  Fingerprint,
  ScanFace,
  FileCheck,
  ShieldPlus,
  ClipboardCheck,
  Activity,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

// Text lives in messages: vetting.steps.<id>
const steps = [
  { id: "identity",   num: "01", Icon: Fingerprint },
  { id: "background", num: "02", Icon: ScanFace },
  { id: "license",    num: "03", Icon: FileCheck },
  { id: "insurance",  num: "04", Icon: ShieldPlus },
  { id: "skills",     num: "05", Icon: ClipboardCheck },
  { id: "monitoring", num: "06", Icon: Activity },
] as const;

export default function VettingProcess() {
  const t = useTranslations("vetting");
  const router = useRouter();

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
              {t("heading")}
            </h2>
            <p className="font-['Poppins'] text-[rgba(13,31,28,0.5)] text-[15px] leading-[1.65] max-w-xs">
              {t("subtitle")}
            </p>
          </div>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[rgba(31,111,95,0.1)] rounded-2xl overflow-hidden border border-[rgba(31,111,95,0.1)]">
          {steps.map((step) => {
            const Icon = step.Icon;
            return (
              <div
                key={step.id}
                className="bg-[#F7F7F5] p-6 flex flex-col min-h-62.5"
              >
                {/* Top */}
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border border-[rgba(31,111,95,0.15)]"
                    style={{ background: "rgba(31,111,95,0.07)" }}
                  >
                    <Icon size={18} strokeWidth={1.75} color="#1F6F5F" />
                  </div>
                  <span className="font-['Fredoka'] text-[11px] font-bold text-[rgba(13,31,28,0.2)] tracking-[0.08em]">
                    {step.num}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-['Fredoka'] text-[#0D1F1C] font-semibold text-[15px] tracking-[-0.02em] leading-snug mb-3">
                  {t(`steps.${step.id}.name`)}
                </h3>

                {/* Description */}
                <p className="font-['Poppins'] text-[13px] text-[rgba(13,31,28,0.52)] leading-[1.7] mb-8">
                  {t(`steps.${step.id}.desc`)}
                </p>

                {/* Learn more */}
                <button
                  onClick={() => router.push("/blog/how-tasklync-vets-professionals")}
                  className="font-['Poppins'] cursor-pointer mt-auto h-11 w-full rounded-xl bg-[#1F6F5F] text-white text-[13px] font-medium hover:opacity-90"
                >
                  {t("learnMore")}
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}