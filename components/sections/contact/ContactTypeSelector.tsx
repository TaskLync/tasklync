// components/sections/contact/ContactTypeSelector.tsx
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import ContactFAQ from "./ContactFAQ";
import DynamicForm from "@/components/forms/DynamicForm";
import type { PublicFormDef } from "@/lib/forms/fields";
import { siteConfig } from "@/config/site";

/** The slug of the form (support, press, partnerships, professional, ...). */
export type ContactType = string;

export default function ContactTypeSelector({ forms }: { forms: PublicFormDef[] }) {
  const t = useTranslations("contactSelector");
  const [selected, setSelected] = useState<ContactType>(
    forms.find((f) => f.slug === "support")?.slug ?? forms[0]?.slug ?? ""
  );
  const active = forms.find((f) => f.slug === selected) ?? forms[0];

  if (!active) {
    return (
      <section id="contact-form" className="bg-[#F7F7F5] px-6 py-16 sm:px-10 lg:px-16">
        <p className="mx-auto max-w-xl text-center font-['Poppins'] text-[14px] leading-[1.7] text-[rgba(13,31,28,0.6)]">
          {t.rich("unavailable", {
            email: siteConfig.contact.email.support,
            mail: (chunks) => (
              <a className="text-[#1F6F5F] underline" href={`mailto:${siteConfig.contact.email.support}`}>
                {chunks}
              </a>
            ),
          })}
        </p>
      </section>
    );
  }

  return (
    <section id="contact-form" className="bg-[#F7F7F5] px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        {/* Tab titles and descriptions come from the database and are not translated. */}
        <div className="mb-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {forms.map((f) => (
            <button
              key={f.slug}
              onClick={() => setSelected(f.slug)}
              aria-pressed={active.slug === f.slug}
              className={`rounded-xl border p-5 text-left transition-colors ${
                active.slug === f.slug
                  ? "border-[#1F6F5F] bg-[rgba(31,111,95,0.05)]"
                  : "border-[rgba(31,111,95,0.12)] bg-white hover:border-[rgba(31,111,95,0.3)]"
              }`}
            >
              <div className="mb-2 flex items-start justify-between">
                <span
                  className={`text-[13.5px] font-semibold tracking-[-0.01em] ${
                    active.slug === f.slug ? "text-[#1F6F5F]" : "text-[#0D1F1C]"
                  }`}
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  {f.title}
                </span>
                {active.slug === f.slug && <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-[#1F6F5F]" />}
              </div>
              {f.description && (
                <p className="text-[12.5px] leading-[1.55] text-[rgba(13,31,28,0.5)]" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {f.description}
                </p>
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div id="faqs" className="space-y-8 lg:col-span-5">
            <ContactFAQ type={active.slug} />
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[rgba(31,111,95,0.12)] p-8">
              <DynamicForm form={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}