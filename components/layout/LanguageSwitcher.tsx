"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { setLocaleAction } from "@/i18n/actions";
import { locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  /** Short labels (EN / RU) for tight spaces like the header. */
  compact?: boolean;
}

export default function LanguageSwitcher({ className, compact = false }: Props) {
  const t = useTranslations("language");
  const current = useLocale() as Locale;
  const [pending, startTransition] = useTransition();

  function change(next: Locale) {
    if (next === current) return;
    startTransition(async () => {
      await setLocaleAction(next);
    });
  }

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-current/20 p-0.5 font-['Poppins'] text-[0.8125rem]",
        pending && "opacity-60",
        className
      )}
    >
      {locales.map((locale) => {
        const full = t(locale === "en" ? "english" : "romanUrdu");
        const short = t(locale === "en" ? "englishShort" : "romanUrduShort");
        const active = locale === current;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => change(locale)}
            aria-pressed={active}
            aria-label={full}
            title={full}
            disabled={pending}
            lang={locale}
            className={cn(
              "cursor-pointer rounded-full px-3 py-1 font-medium transition-colors",
              active ? "bg-current/10 font-semibold" : "opacity-70 hover:opacity-100"
            )}
          >
            {compact ? short : full}
          </button>
        );
      })}
    </div>
  );
}