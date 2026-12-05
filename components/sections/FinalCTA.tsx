"use client";

import { DownloadButtons } from "@/components/download/DownloadButtons";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#F7F7F5] py-16 md:py-24">
      {/* Dot texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: "radial-gradient(rgba(13,31,28,0.055) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">
        {/* Green card */}
        <div
          className="relative overflow-hidden rounded-[20px]"
          style={{
            background: "linear-gradient(135deg,#1a4a3a 0%,#1F6F5F 40%,#2FA084 75%,#3ab896 100%)",
            boxShadow: "0 24px 80px rgba(31,111,95,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full opacity-20"
            style={{ background: "radial-gradient(circle,#6FCF97 0%,transparent 70%)" }}
          />
          <div
            className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full opacity-[0.12]"
            style={{ background: "radial-gradient(circle,#0D1F1C 0%,transparent 70%)" }}
          />

          <div className="relative z-10 flex flex-col items-center px-6 py-14 text-center sm:px-10 md:px-20 md:py-20">
            {/* Eyebrow */}
            <span className="mb-4 font-['Poppins'] text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
              Now serving Faisalabad
            </span>

            {/* Headline */}
            <h2
              className="mb-5 font-['Fredoka'] font-bold leading-[1.05] tracking-[-0.02em] text-white"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
            >
              Ready to get{" "}
              <span
                style={{
                  backgroundImage: "linear-gradient(100deg,#d4f5e6 0%,#a7edcc 50%,#6FCF97 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                things done?
              </span>
            </h2>

            {/* Subtitle (visible on all screens now) */}
            <p className="mb-9 max-w-md font-['Poppins'] text-[14px] leading-[1.7] text-white/75 md:mb-10 md:text-[15px]">
              Download the TaskLync app and connect with verified professionals
              in minutes, wherever you are.
            </p>

            {/* App store buttons: column layout so any helper text sits UNDER the buttons */}
            <DownloadButtons
              audience="customer"
              tone="dark"
              className="flex w-full flex-col items-center text-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;