// app/(marketing)/download/page.tsx
import { getTranslations } from "next-intl/server";
import DownloadExperience from "@/components/download/DownloadExperience";
import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";
import { buildSchemaGraph, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo/schemas";

export const revalidate = 60;

export async function generateMetadata() {
  const t = await getTranslations("downloadPage");

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/download",
  });
}

export default async function DownloadPage({
  searchParams,
}: {
  searchParams: Promise<{ for?: string }>;
}) {
  const t = await getTranslations("downloadPage");
  const { for: audienceParam } = await searchParams;
  const audience = audienceParam === "worker" ? "worker" : "customer";

  const schema = buildSchemaGraph([
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Download", url: "/download" },
    ]),
  ]);

  return (
    <main className="bg-[#F7F7F5] px-6 pb-20 pt-[130px] sm:px-10 lg:px-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <span className="font-['Poppins'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F6F5F]">
          {t("eyebrow")}
        </span>
        <h1
          className="mt-3 font-['Fredoka'] font-bold leading-[1.06] tracking-[-0.03em] text-[#0D1F1C]"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
        >
          {t("heading")}
        </h1>
        <p className="mt-3 font-['Poppins'] text-[15px] leading-[1.75] text-[rgba(13,31,28,0.55)]">
          {t("sub")}
        </p>
      </div>
      <DownloadExperience initialAudience={audience} />
    </main>
  );
}