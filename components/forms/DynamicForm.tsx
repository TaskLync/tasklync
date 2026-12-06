// components/forms/DynamicForm.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/components/ui/Toast";
import { useAnalytics } from "@/hooks/useAnalytics";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";
import {
  validateSubmission,
  type FormFieldDef,
  type PublicFormDef,
  type ValidationMessenger,
} from "@/lib/forms/fields";

const CONTROL =
  "w-full rounded-xl border bg-[#F7F7F5] px-4 font-['Poppins'] text-[13px] text-[#0D1F1C] placeholder:text-[rgba(13,31,28,0.35)] focus:outline-none focus:ring-2 focus:ring-[#1F6F5F]/30";

function autoComplete(f: FormFieldDef): string | undefined {
  if (f.mapsTo === "name") return "name";
  if (f.mapsTo === "email") return "email";
  if (f.mapsTo === "phone") return "tel";
  return undefined;
}

export default function DynamicForm({ form, showTitle = true }: { form: PublicFormDef; showTitle?: boolean }) {
  const t = useTranslations("dynamicForm");
  const tVal = useTranslations("formValidation");
  const { show } = useToast();
  const { track } = useAnalytics();

  // Field labels, placeholders, options, titles and success messages come from the database
  // and are intentionally NOT translated. Only the validation sentence around the label is.
  const messenger: ValidationMessenger = (code, params) => tVal(code, params);

  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [honey, setHoney] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);
  const renderedAt = useRef<number>(0);

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  // Switching forms (contact tabs) resets state.
  useEffect(() => {
    setValues({});
    setErrors({});
    setAgree(false);
    setDoneMessage(null);
    renderedAt.current = Date.now();
  }, [form.slug]);

  const id = (f: FormFieldDef) => `${form.slug}-${f.name}`;
  const set = (name: string, v: string) => {
    setValues((s) => ({ ...s, [name]: v }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const result = validateSubmission(form.fields, values, messenger);
    if (!result.ok) {
      setErrors(result.errors);
      const first = form.fields.find((f) => result.errors[f.name]);
      if (first) document.getElementById(id(first))?.focus();
      return;
    }
    if (!agree) {
      show({ message: t("consentRequired"), variant: "error" });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/forms/${form.slug}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: values,
          _honey: honey,
          _ts: Date.now() - renderedAt.current,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 429) {
        show({ message: t("tooMany"), variant: "error" });
        return;
      }
      if (!res.ok || !data.success) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        show({ message: data.error ?? t("generic"), variant: "error" });
        return;
      }

      track(ANALYTICS_EVENTS.FORM_SUBMITTED, { form: form.slug });
      setDoneMessage(data.message ?? form.successMessage);
    } catch {
      show({ message: t("network"), variant: "error" });
    } finally {
      setLoading(false);
    }
  }

  if (doneMessage) {
    return (
      <div role="status" className="rounded-2xl border border-[rgba(31,111,95,0.12)] p-8 text-center">
        <p className="font-['Fredoka'] text-[18px] font-semibold text-[#1F6F5F]">{t("received")}</p>
        <p className="mx-auto mt-2 max-w-sm font-['Poppins'] text-[14px] leading-[1.7] text-[rgba(13,31,28,0.6)]">
          {doneMessage}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
      {showTitle && (
        <h3 className="font-['Fredoka'] text-[15px] font-semibold text-[#0D1F1C]">{form.title}</h3>
      )}

      {form.fields.map((f) => {
        const err = errors[f.name];
        const common = {
          id: id(f),
          name: f.name,
          value: values[f.name] ?? "",
          "aria-invalid": err ? true : undefined,
          "aria-describedby": err ? `${id(f)}-err` : f.helpText ? `${id(f)}-help` : undefined,
          className: `${CONTROL} ${err ? "border-red-400" : "border-[rgba(31,111,95,0.2)]"}`,
        };
        return (
          <div key={f.id}>
            <label htmlFor={id(f)} className="mb-1.5 block font-['Poppins'] text-[13px] font-medium text-[#0D1F1C]">
              {f.label}
              {!f.required && (
                <span className="ml-1 text-[11px] font-normal text-[rgba(13,31,28,0.4)]">{t("optional")}</span>
              )}
            </label>

            {f.type === "textarea" ? (
              <textarea
                {...common}
                rows={4}
                placeholder={f.placeholder ?? undefined}
                onChange={(e) => set(f.name, e.target.value)}
                className={`${common.className} py-3`}
              />
            ) : f.type === "select" ? (
              <select
                {...common}
                onChange={(e) => set(f.name, e.target.value)}
                className={`${common.className} h-11`}
              >
                <option value="">{t("select")}</option>
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type={f.type === "email" ? "email" : f.type === "tel" ? "tel" : f.type === "number" ? "number" : "text"}
                inputMode={f.type === "url" ? "url" : undefined}
                autoComplete={autoComplete(f)}
                placeholder={f.placeholder ?? undefined}
                onChange={(e) => set(f.name, e.target.value)}
                className={`${common.className} h-11`}
              />
            )}

            {f.helpText && !err && (
              <p id={`${id(f)}-help`} className="mt-1 font-['Poppins'] text-[11.5px] text-[rgba(13,31,28,0.45)]">
                {f.helpText}
              </p>
            )}
            {err && (
              <p id={`${id(f)}-err`} role="alert" className="mt-1 font-['Poppins'] text-[12px] text-red-600">
                {err}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot: invisible to people, tempting to bots */}
      <input
        type="text"
        name="_honey"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <label className="flex cursor-pointer items-start gap-3 font-['Poppins'] text-[12.5px] text-[rgba(13,31,28,0.7)]">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-0.5 cursor-pointer"
        />
        <span>
          {t.rich("agree", {
            privacy: (chunks) => (
              <a
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1F6F5F] underline"
              >
                {chunks}
              </a>
            ),
            terms: (chunks) => (
              <a
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1F6F5F] underline"
              >
                {chunks}
              </a>
            ),
          })}
        </span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="h-12 w-full cursor-pointer rounded-xl bg-[#1F6F5F] font-['Poppins'] text-[14px] font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? t("sending") : t("submit")}
      </button>
    </form>
  );
}