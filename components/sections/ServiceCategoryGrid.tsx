// components/sections/ServiceCategoryGrid.tsx
"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Wrench, Zap, Hammer, Sparkles, Tv, ArrowRight } from "lucide-react";

// Text lives in messages: serviceGrid.categories.<id>
const categories = [
  { id: "plumbing",    icon: Wrench,   image: "/images/services/plumbing.avif" },
  { id: "electrical",  icon: Zap,      image: "/images/services/electrical.avif" },
  { id: "carpentry",   icon: Hammer,   image: "/images/services/carpentry.avif" },
  { id: "carMechanic", icon: Wrench,   image: "/images/services/car-mechanic.avif" },
  { id: "cleaning",    icon: Sparkles, image: "/images/services/cleaning.avif" },
  { id: "tvTech",      icon: Tv,       image: "/images/services/tv-tech.avif" },
] as const;

type Category = (typeof categories)[number];

export default function ServiceCategoryGrid() {
  const t = useTranslations("serviceGrid");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const cardWidth = el.scrollWidth / categories.length;
      const index = Math.min(
        categories.length - 1,
        Math.round(el.scrollLeft / cardWidth)
      );
      setActiveIndex(index);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#F7F7F5] py-10 lg:py-14">

      <div className="relative mx-auto max-w-[1200px] p-6 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="mb-14">
          <span className="font-['Poppins'] inline-block mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F6F5F]">
            {t("eyebrow")}
          </span>

          <h2
            className="font-['Fredoka'] font-bold text-[#0D1F1C] leading-[1.05] tracking-[-0.025em]"
            style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)" }}
          >
            {t("headingPre")}
            <br />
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

          <p className="font-['Poppins'] mt-4 text-[15px] leading-[1.72] text-[rgba(13,31,28,0.48)]">
            {t("subtitle")}
          </p>
        </div>

        {/* Grid — desktop */}
        <div className="hidden md:grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {categories.map((cat) => <ServiceCard key={cat.id} cat={cat} />)}
        </div>

        {/* Scroll — mobile */}
        <div
          ref={scrollRef}
          className="
            md:hidden flex gap-4
            overflow-x-auto snap-x snap-mandatory
            [-webkit-overflow-scrolling:touch]
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            -mx-6 px-6 pr-6 pb-2
          "
        >
          {categories.map((cat) => (
            <div key={cat.id} className="min-w-[72vw] max-w-[72vw] snap-start shrink-0">
              <ServiceCard cat={cat} />
            </div>
          ))}
        </div>

        {/* Mobile scroll indicator */}
        <div className="flex md:hidden justify-center gap-1.5 mt-5">
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => {
                const el = scrollRef.current;
                if (!el) return;
                const cardWidth = el.scrollWidth / categories.length;
                el.scrollTo({ left: cardWidth * i, behavior: "smooth" });
              }}
              className={`h-1.5 rounded-full border-none cursor-pointer transition-all duration-300 ${
                activeIndex === i ? "w-6 bg-[#1F6F5F]" : "w-1.5 bg-[#0D1F1C]/20"
              }`}
              aria-label={t("goTo", { name: t(`categories.${cat.id}.name`) })}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function ServiceCard({ cat }: { cat: Category }) {
  const t = useTranslations("serviceGrid");
  const Icon = cat.icon;
  const name = t(`categories.${cat.id}.name`);

  return (
    <div className="group flex flex-col overflow-hidden rounded-[20px] border border-black/[0.07] bg-white hover:shadow-[0_20px_60px_rgba(13,31,28,0.08)] hover:-translate-y-0.5 transition-[box-shadow,transform] duration-300">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={cat.image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(13,31,28,0.6), rgba(13,31,28,0.08))" }}
        />

        {/* Icon */}
        <div
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-[12px] text-white"
          style={{
            background: "rgba(255,255,255,0.14)",
            border: "1px solid rgba(255,255,255,0.18)",
            backdropFilter: "blur(8px)",
          }}
        >
          <Icon size={17} strokeWidth={2} />
        </div>

        {/* Name */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-['Fredoka'] text-[22px] font-bold tracking-[-0.02em] text-white leading-none">
            {name}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">

        {/* Stat */}
        <span className="font-['Poppins'] inline-block mb-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1F6F5F]">
          {t(`categories.${cat.id}.stat`)}
        </span>

        <p className="font-['Poppins'] text-[13.5px] leading-[1.72] text-[rgba(13,31,28,0.52)] flex-1 mb-5">
          {t(`categories.${cat.id}.description`)}
        </p>

        {/* Divider */}
        <div className="h-px bg-black/[0.06] mb-4" />

        {/* CTA row */}
        <Link
          href="/download?for=customer"
          className="cursor-pointer flex items-center justify-between bg-transparent border-none p-0 w-full text-left"
        >
          <span className="font-['Poppins'] text-[13px] font-semibold text-[#1F6F5F]">
            {t("cta")}
          </span>
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-200 group-hover:bg-[#1F6F5F] group-hover:text-white"
            style={{ background: "rgba(31,111,95,0.08)", color: "#1F6F5F" }}
          >
            <ArrowRight size={14} strokeWidth={2.5} />
          </span>
        </Link>

      </div>
    </div>
  );
}