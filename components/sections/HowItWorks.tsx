"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const steps = [
  { id: "search", num: "01", image: "/images/home/search-and-select-home-service-tasklync.png" },
  { id: "book",   num: "02", image: "/images/home/book-home-service-under-30-seconds-tasklync.png" },
  { id: "pay",    num: "03", image: "/images/home/job-done-pay-securely-tasklync-home-services.png" },
] as const;

export default function HowItWorks() {
  const t = useTranslations("howItWorks");
  const [active, setActive] = useState(0);
  const [imgVisible, setImgVisible] = useState(true);
  const { ref } = useIntersectionObserver({ threshold: 0.15 });

  const handleStepChange = (i: number) => {
    if (i === active) return;
    setImgVisible(false);
    setTimeout(() => {
      setActive(i);
      setImgVisible(true);
    }, 180);
  };

  const step = steps[active];

  return (
    <>
      <style>{`
        .hiw-img-wrap {
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
      `}</style>

      <section
        id="how-it-works"
        className="bg-[#F7F7F5] py-16 lg:py-28"
        ref={ref as React.RefObject<HTMLDivElement>}
      >
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="mb-10 lg:mb-14">
            <span
              className="inline-block mb-3 text-[#1F6F5F] uppercase text-[11px] font-semibold tracking-[0.14em]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {t("eyebrow")}
            </span>
            <h2
              className="text-[#0D1F1C] leading-[1.06] tracking-[-0.025em] font-bold"
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
              }}
            >
              {t("headingPre")}{" "}
              <em className="not-italic text-[#4ECBA5]">{t("headingEm")}</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-8 lg:gap-16 items-start">
            <div className="flex flex-col divide-y divide-[rgba(31,111,95,0.1)]">
              {steps.map((s, i) => {
                const isActive = active === i;
                return (
                  <div
                    key={s.id}
                    className="relative flex gap-4 py-5 px-2 cursor-pointer"
                    onMouseEnter={() => handleStepChange(i)}
                    onClick={() => handleStepChange(i)}
                  >
                    <div
                      className="absolute left-0 top-5 bottom-5 w-[2.5px] rounded-r-full bg-[#4ECBA5]"
                      style={{ opacity: isActive ? 1 : 0, transition: "opacity 0.2s ease" }}
                    />
                    <span
                      className="shrink-0 text-[13px] font-semibold mt-[2px]"
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        color: isActive ? "#1F6F5F" : "rgba(13,31,28,0.25)",
                        transition: "color 0.2s ease",
                      }}
                    >
                      {s.num}
                    </span>
                    <div>
                      <p
                        className="text-[1rem] font-semibold leading-snug mb-1"
                        style={{
                          fontFamily: "'Fredoka', sans-serif",
                          color: isActive ? "#0D1F1C" : "rgba(13,31,28,0.5)",
                          transition: "color 0.2s ease",
                        }}
                      >
                        {t(`steps.${s.id}.title`)}
                      </p>
                      <p
                        className="text-[13px] leading-[1.65] text-[rgba(13,31,28,0.42)]"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {t(`steps.${s.id}.body`)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="hidden lg:block sticky top-28">
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <div
                  className="hiw-img-wrap absolute inset-0"
                  style={{
                    opacity: imgVisible ? 1 : 0,
                    transform: imgVisible ? "scale(1)" : "scale(1.015)",
                  }}
                >
                  <Image
                    src={step.image}
                    alt={t(`steps.${step.id}.alt`)}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1440px) 55vw, 780px"
                    priority={active === 0}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}