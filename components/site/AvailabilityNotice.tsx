// components/site/AvailabilityNotice.tsx
"use client";

import { MapPin } from "lucide-react";
import { useSiteConfig } from "@/components/site/SiteConfigProvider";

export function AvailabilityNotice({ variant = "card" }: { variant?: "card" | "inline" }) {
  const { launch } = useSiteConfig();

  if (variant === "inline") {
    return (
      <p className="font-['Poppins'] text-[13px] leading-[1.7] text-[rgba(13,31,28,0.55)]">
        <strong className="font-semibold text-[#0D1F1C]">{launch.headline}.</strong>{" "}
        {launch.availabilityNote}
      </p>
    );
  }

  return (
    <div className="rounded-2xl border border-[rgba(31,111,95,0.18)] bg-[rgba(31,111,95,0.05)] p-5">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgba(31,111,95,0.12)] text-[#1F6F5F]">
          <MapPin size={16} strokeWidth={2} />
        </span>
        <div>
          <p className="font-['Fredoka'] text-[17px] font-semibold text-[#0D1F1C]">{launch.headline}</p>
          <p className="mt-1 font-['Poppins'] text-[13.5px] leading-[1.7] text-[rgba(13,31,28,0.6)]">
            {launch.subheadline}
          </p>
          <p className="mt-2 font-['Poppins'] text-[12.5px] leading-[1.7] text-[rgba(13,31,28,0.5)]">
            {launch.availabilityNote} {launch.unavailableNote}
          </p>
        </div>
      </div>
    </div>
  );
}

export default AvailabilityNotice;