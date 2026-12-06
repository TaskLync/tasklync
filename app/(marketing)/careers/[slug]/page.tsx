// app/(marketing)/careers/[slug]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import DynamicForm from "@/components/forms/DynamicForm";
import { getPublicForms } from "@/lib/forms/server";
import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const t = await getTranslations("careersDetail");
  const form = (await getPublicForms("careers")).find((f) => f.slug === slug);
  if (!form) return {};
  return buildMetadata({
    // form.title and form.description come from the database and are not translated.
    title: `${form.title} | ${t("titleSuffix")}`,
    description: form.description ?? t("defaultDescription"),
    path: `/careers/${form.slug}`,
  });
}

export default async function CareersFormPage({ params }: Params) {
  const { slug } = await params;
  const t = await getTranslations("careersDetail");
  const form = (await getPublicForms("careers")).find((f) => f.slug === slug);
  if (!form) notFound();

  return (
    <main className="bg-[#F7F7F5] px-6 pb-24 pt-[130px] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[760px]">
        <Link href="/careers" className="font-['Poppins'] text-[13px] text-[#1F6F5F] underline underline-offset-2">
          {t("allCareers")}
        </Link>
        <h1
          className="mt-3 font-['Fredoka'] font-bold leading-[1.1] tracking-[-0.03em] text-[#0D1F1C]"
          style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}
        >
          {form.title}
        </h1>
        {form.description && (
          <p className="mt-3 font-['Poppins'] text-[14.5px] leading-[1.8] text-[rgba(13,31,28,0.6)]">{form.description}</p>
        )}
        <div className="mt-8 rounded-2xl border border-[rgba(31,111,95,0.12)] bg-white p-6 sm:p-8">
          <DynamicForm form={form} showTitle={false} />
        </div>
      </div>
    </main>
  );
}