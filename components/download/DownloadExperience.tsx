// components/download/DownloadExperience.tsx
"use client";

import { useState } from "react";
import { DownloadButtons, type Audience } from "./DownloadButtons";
import { AvailabilityNotice } from "@/components/site/AvailabilityNotice";

const CONTENT: Record<
  Audience,
  { tab: string; title: string; body: string; steps: string[]; note?: string }
> = {
  customer: {
    tab: "I need a service",
    title: "TaskLync Customer App",
    body: "Find verified home service professionals near you, see who is available, and book from your phone.",
    steps: [
      "Download the TaskLync Customer app.",
      "Enter your address and choose the service you need.",
      "See professionals available for your location. If none are available yet, check again later.",
    ],
  },
  worker: {
    tab: "I'm a professional",
    title: "TaskLync Worker App",
    body: "Create your profile, submit your documents and get matched with customers in your area.",
    steps: [
      "Download the TaskLync Worker app and create your profile.",
      "Submit your identity documents and service categories for verification.",
      "Once verified, you can receive job requests for your area.",
    ],
    note: "We are onboarding professionals gradually in Faisalabad. The number of requests depends on demand for your service and location.",
  },
};

export default function DownloadExperience({ initialAudience }: { initialAudience: Audience }) {
  const [audience, setAudience] = useState<Audience>(initialAudience);
  const c = CONTENT[audience];

  return (
    <div className="mx-auto w-full max-w-[860px]">
      <div
        role="tablist"
        aria-label="Choose your app"
        className="mx-auto mb-8 flex w-full max-w-md rounded-full border border-[rgba(31,111,95,0.15)] bg-[rgba(31,111,95,0.06)] p-1"
      >
        {(Object.keys(CONTENT) as Audience[]).map((a) => (
          <button
            key={a}
            role="tab"
            id={`tab-${a}`}
            aria-selected={audience === a}
            aria-controls={`panel-${a}`}
            onClick={() => setAudience(a)}
            className={`flex-1 rounded-full px-4 py-2.5 font-['Poppins'] text-[13px] font-semibold transition-colors ${
              audience === a ? "bg-[#1F6F5F] text-white" : "text-[rgba(13,31,28,0.55)] hover:text-[#0D1F1C]"
            }`}
          >
            {CONTENT[a].tab}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${audience}`}
        aria-labelledby={`tab-${audience}`}
        className="rounded-3xl border border-[rgba(31,111,95,0.12)] bg-white p-7 sm:p-10"
        style={{ boxShadow: "0 4px 32px rgba(13,31,28,0.06)" }}
      >
        <h2 className="font-['Fredoka'] text-[1.7rem] font-bold tracking-[-0.02em] text-[#0D1F1C]">{c.title}</h2>
        <p className="mt-2 max-w-xl font-['Poppins'] text-[14.5px] leading-[1.75] text-[rgba(13,31,28,0.55)]">{c.body}</p>

        <DownloadButtons audience={audience} className="mt-6" />

        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {c.steps.map((s, i) => (
            <li key={s} className="rounded-2xl bg-[#F7F7F5] p-4">
              <span className="font-['Fredoka'] text-[13px] font-bold text-[#1F6F5F]">0{i + 1}</span>
              <p className="mt-1 font-['Poppins'] text-[13px] leading-[1.65] text-[rgba(13,31,28,0.62)]">{s}</p>
            </li>
          ))}
        </ol>

        {c.note && (
          <p className="mt-5 font-['Poppins'] text-[12.5px] leading-[1.7] text-[rgba(13,31,28,0.5)]">{c.note}</p>
        )}
      </div>

      <div className="mt-6">
        <AvailabilityNotice />
      </div>
    </div>
  );
}