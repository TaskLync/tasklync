import { useTranslations } from "next-intl";

// Only these form slugs have FAQ text. Any other slug (added later in the admin panel) shows no FAQ.
const KNOWN_TYPES = ["support", "press", "partnerships", "professional"] as const;
type KnownType = (typeof KNOWN_TYPES)[number];

const QUESTION_IDS = ["q1", "q2", "q3"] as const;

function isKnownType(type: string): type is KnownType {
  return (KNOWN_TYPES as readonly string[]).includes(type);
}

export default function ContactFAQ({ type }: { type: string }) {
  const t = useTranslations("contactFaq");

  if (!isKnownType(type)) return null;

  return (
    <div>
      <div
        className="text-[#0D1F1C] font-semibold text-[13px] uppercase tracking-[0.08em] mb-5"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {t("heading")}
      </div>

      <div className="space-y-4">
        {QUESTION_IDS.map((id) => (
          <div
            key={id}
            className="border border-[rgba(31,111,95,0.1)] rounded-xl p-5 bg-white"
          >
            <div
              className="text-[#0D1F1C] font-medium text-[13.5px] leading-snug mb-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {t(`${type}.${id}.q`)}
            </div>
            <p
              className="text-[rgba(13,31,28,0.6)] text-[13px] leading-[1.7]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {t(`${type}.${id}.a`)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}