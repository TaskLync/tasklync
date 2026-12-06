// app/(marketing)/careers/page.tsx
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import DynamicForm from "@/components/forms/DynamicForm";
import { getPublicForms } from "@/lib/forms/server";
import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";
import { buildSchemaGraph, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo/schemas";
import { siteConfig } from "@/config/site";

export const revalidate = 60;

export async function generateMetadata() {
  const t = await getTranslations("careersPage");

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/careers",
  });
}

const VALUE_IDS = ["own", "solve", "grow"] as const;

export default async function CareersPage() {
  const t = await getTranslations("careersPage");
  const forms = await getPublicForms("careers");

  const schema = buildSchemaGraph([
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Careers", url: "/careers" },
    ]),
  ]);

  return (
    <main className="bg-[#F7F7F5] px-6 pb-24 pt-[130px] sm:px-10 lg:px-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-[1000px]">
        <span className="font-['Poppins'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F6F5F]">{t("eyebrow")}</span>
        <h1
          className="mt-3 font-['Fredoka'] font-bold leading-[1.06] tracking-[-0.03em] text-[#0D1F1C]"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
        >
          {t("heading")}
        </h1>
        <p className="mt-4 max-w-2xl font-['Poppins'] text-[15px] leading-[1.8] text-[rgba(13,31,28,0.6)]">
          {t("intro")}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {VALUE_IDS.map((id) => (
            <div key={id} className="rounded-2xl border border-[rgba(31,111,95,0.1)] bg-white p-5">
              <p className="font-['Fredoka'] text-[16px] font-semibold text-[#0D1F1C]">{t(`values.${id}.t`)}</p>
              <p className="mt-1 font-['Poppins'] text-[13px] leading-[1.7] text-[rgba(13,31,28,0.55)]">{t(`values.${id}.b`)}</p>
            </div>
          ))}
        </div>

        <section className="mt-12" aria-labelledby="apply">
          <h2 id="apply" className="font-['Fredoka'] text-[1.6rem] font-bold text-[#0D1F1C]">
            {forms.length > 1 ? t("openApplications") : t("apply")}
          </h2>

          {forms.length === 0 && (
            <p className="mt-3 font-['Poppins'] text-[14px] leading-[1.7] text-[rgba(13,31,28,0.6)]">
              {t.rich("noApplications", {
                email: siteConfig.contact.email.hello,
                mail: (chunks) => (
                  <a className="text-[#1F6F5F] underline" href={`mailto:${siteConfig.contact.email.hello}`}>
                    {chunks}
                  </a>
                ),
              })}
            </p>
          )}

          {forms.length === 1 && (
            <div className="mt-5 rounded-2xl border border-[rgba(31,111,95,0.12)] bg-white p-6 sm:p-8">
              {forms[0].description && (
                <p className="mb-6 font-['Poppins'] text-[13.5px] leading-[1.7] text-[rgba(13,31,28,0.6)]">
                  {forms[0].description}
                </p>
              )}
              <DynamicForm form={forms[0]} showTitle={false} />
            </div>
          )}

          {forms.length > 1 && (
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {forms.map((f) => (
                <li key={f.id} className="rounded-2xl border border-[rgba(31,111,95,0.12)] bg-white p-6">
                  <p className="font-['Fredoka'] text-[17px] font-semibold text-[#0D1F1C]">{f.title}</p>
                  {(f.meta.department || f.meta.location || f.meta.employmentType) && (
                    <p className="mt-1 font-['Poppins'] text-[12px] text-[#1F6F5F]">
                      {[f.meta.department, f.meta.location, f.meta.employmentType].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  {f.description && (
                    <p className="mt-2 line-clamp-3 font-['Poppins'] text-[13px] leading-[1.7] text-[rgba(13,31,28,0.55)]">
                      {f.description}
                    </p>
                  )}
                  <Link
                    href={`/careers/${f.slug}`}
                    className="mt-4 inline-flex rounded-full bg-[#1F6F5F] px-5 py-2 font-['Poppins'] text-[13px] font-semibold text-white hover:bg-[#18594c]"
                  >
                    {t("applyButton")}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}