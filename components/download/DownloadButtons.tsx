// components/download/DownloadButtons.tsx
"use client";

import { useTranslations } from "next-intl";
import { useSiteConfig } from "@/components/site/SiteConfigProvider";
import { usePlatform } from "@/hooks/usePlatform";
import { useAnalytics } from "@/hooks/useAnalytics";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";

export type Audience = "customer" | "worker";

interface Props {
  audience: Audience;
  /** "light" = on a light background, "dark" = on the green card */
  tone?: "light" | "dark";
  className?: string;
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 2.8v18.4c0 .5.6.8 1 .5l15.2-9.2c.4-.2.4-.8 0-1L5 2.3c-.4-.3-1 0-1 .5Z" />
    </svg>
  );
}
function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.9-.8-3.1-.8-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.5.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.1.7 1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.7-1-2.7-4ZM14 5.7c.6-.8 1.1-1.9.9-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1.1.1 2.2-.5 2.8-1.3Z" />
    </svg>
  );
}

export function DownloadButtons({ audience, tone = "light", className = "" }: Props) {
  const t = useTranslations("downloadButtons");
  const { appLinks } = useSiteConfig();
  const platform = usePlatform();
  const { track } = useAnalytics();

  const app = audience === "customer" ? appLinks.customerApp : appLinks.workerApp;

  const stores = [
    { id: "android" as const, label: "Google Play", kicker: t("kickerGet"), href: app.android, Icon: PlayIcon },
    { id: "ios" as const, label: "App Store", kicker: t("kickerDownload"), href: app.ios, Icon: AppleIcon },
  ];
  if (platform === "ios") stores.reverse();

  const anyLive = app.enabled && stores.some((s) => s.href);
  const onMobile = platform !== "other";

  const filled =
    tone === "dark"
      ? "bg-white text-[#0D1F1C] hover:bg-[#F7F7F5]"
      : "bg-[#1F6F5F] text-white hover:bg-[#18594c]";
  const outline =
    tone === "dark"
      ? "border border-white/40 text-white hover:bg-white/10"
      : "border border-[rgba(31,111,95,0.35)] text-[#1F6F5F] hover:bg-[rgba(31,111,95,0.06)]";
  const disabled =
    tone === "dark"
      ? "border border-white/25 text-white/60 cursor-not-allowed"
      : "border border-[rgba(13,31,28,0.15)] text-[rgba(13,31,28,0.4)] cursor-not-allowed";

  return (
    <div className={className}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {stores.map((s, i) => {
          const live = app.enabled && Boolean(s.href);
          const base =
            "inline-flex min-w-[190px] items-center justify-center gap-3 rounded-xl px-5 py-3 font-['Poppins'] transition-colors duration-200";
          const inner = (
            <>
              <s.Icon />
              <span className="flex flex-col text-left leading-tight">
                <span className="text-[10px] font-medium uppercase tracking-[0.08em] opacity-80">
                  {live ? s.kicker : t("comingSoon")}
                </span>
                <span className="text-[14px] font-semibold">{s.label}</span>
              </span>
            </>
          );

          if (!live) {
            return (
              <span key={s.id} role="link" aria-disabled="true" className={`${base} ${disabled}`}>
                {inner}
              </span>
            );
          }

          // On a phone the matching store is the primary action, the other is secondary.
          const style = onMobile && i > 0 ? outline : filled;
          return (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track(ANALYTICS_EVENTS.DOWNLOAD_CLICKED, { audience, store: s.id })
              }
              className={`${base} ${style}`}
            >
              {inner}
            </a>
          );
        })}
      </div>

      {!anyLive && (
        <p
          className={`mt-3 font-['Poppins'] text-[12px] ${
            tone === "dark" ? "text-white/70" : "text-[rgba(13,31,28,0.5)]"
          }`}
        >
          {t("finalising")}
        </p>
      )}
    </div>
  );
}