import { useTranslations } from "next-intl";

// Text lives in messages: boilerplate.items.<id> and boilerplate.facts.<id>
const BOILERPLATE_IDS = ["sentence", "paragraph", "extended"] as const;
const FACT_IDS = ["founded", "hq", "industry", "stage", "website", "category", "focus", "press"] as const;

export default function CompanyBoilerplate() {
  const t = useTranslations("boilerplate");

  return (
    <section className="w-full bg-[#F7F7F5] py-20 lg:py-32 px-6 sm:px-10 lg:px-16 border-b border-[rgba(31,111,95,0.1)]">
      <div className="mx-auto w-full" style={{ maxWidth: "1200px" }}>
        <span
          className="inline-block mb-4 text-[#1F6F5F] uppercase text-[11px] font-semibold tracking-[0.14em]"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          {t("eyebrow")}
        </span>

        <h2
          className="text-[#0D1F1C] font-bold leading-[1.1] tracking-[-0.025em] mb-4"
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: "clamp(1.85rem, 3.6vw, 2.85rem)",
          }}
        >
          {t("heading")}
        </h2>

        <p
          className="text-[rgba(13,31,28,0.52)] leading-[1.8] mb-12 max-w-[460px]"
          style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.9rem" }}
        >
          {t.rich("intro", {
            mail: (chunks) => (
              <a
                href="mailto:press@tasklync.pk"
                className="text-[#1F6F5F] underline underline-offset-2"
              >
                {chunks}
              </a>
            ),
          })}
        </p>

        {/* Boilerplate cards — landscape */}
        <div className="space-y-5">
          {BOILERPLATE_IDS.map((id) => (
            <div
              key={id}
              className="bg-white border border-[rgba(31,111,95,0.1)] rounded-2xl overflow-hidden"
            >
              <div className="bg-[#F7F7F5] border-b border-[rgba(31,111,95,0.1)] px-6 py-3">
                <span
                  className="text-[#0D1F1C] text-[12px] font-semibold uppercase tracking-[0.07em]"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  {t(`items.${id}.label`)}
                </span>
              </div>

              <div className="px-6 py-5">
                <p
                  className="text-[rgba(13,31,28,0.68)] leading-[1.85]"
                  style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13.5px" }}
                >
                  {t(`items.${id}.text`)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Key facts */}
        <div className="mt-20">
          <h3
            className="text-[#0D1F1C] font-semibold text-[13px] uppercase tracking-[0.08em] mb-6"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            {t("keyFactsTitle")}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FACT_IDS.map((id) => (
              <div
                key={id}
                className="bg-white border border-[rgba(31,111,95,0.1)] rounded-2xl p-5"
              >
                <span
                  className="block text-[rgba(13,31,28,0.45)] text-[11px] uppercase tracking-[0.06em] mb-2"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {t(`facts.${id}.label`)}
                </span>

                <span
                  className="block text-[#0D1F1C] font-semibold text-[14px]"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  {t(`facts.${id}.value`)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}