// components/download/DownloadLink.tsx
"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useAnalytics } from "@/hooks/useAnalytics";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";

interface Props {
  audience?: "customer" | "worker";
  /** Already-translated label. Falls back to the translated "Download App". */
  label?: string;
  icon?: boolean;
  className?: string;
}

const HERO_CLASS =
  "inline-flex items-center gap-2 rounded-full bg-[#1F6F5F] px-6 py-[11px] font-['Poppins'] text-[0.875rem] font-semibold text-white transition-[background,box-shadow] duration-200 hover:bg-[#18594c] hover:shadow-[0_4px_20px_rgba(31,111,95,0.55)] active:scale-[0.97]";

/** Replaces every "Download App" button that used to show a waitlist toast. */
export function DownloadLink({
  audience = "customer",
  label,
  icon = true,
  className,
}: Props) {
  const t = useTranslations("downloadLink");
  const { track } = useAnalytics();
  const text = label ?? t("defaultLabel");

  return (
    <Link
      href={`/download?for=${audience}`}
      onClick={() => track(ANALYTICS_EVENTS.HERO_CTA_CLICKED, { cta_text: text, audience })}
      className={className ?? HERO_CLASS}
    >
      {icon && (
        <svg
          viewBox="0 0 24 24"
          className="h-[16px] w-[16px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M17 12l-5 5-5-5M12 17V3M5 21h14" />
        </svg>
      )}
      {text}
    </Link>
  );
}

export default DownloadLink;