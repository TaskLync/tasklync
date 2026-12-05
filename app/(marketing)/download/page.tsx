// app/(marketing)/download/page.tsx
import DownloadExperience from "@/components/download/DownloadExperience";
import { generateMetadata } from "@/lib/seo/metadata";
import { buildSchemaGraph, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo/schemas";

export const revalidate = 60;

export const metadata = generateMetadata({
  title: "Download the TaskLync App | Now Serving Faisalabad",
  description:
    "Download the TaskLync Customer or Worker app. Now serving Faisalabad. Service availability depends on your location and the service you choose.",
  path: "/download",
});

export default async function DownloadPage({
  searchParams,
}: {
  searchParams: Promise<{ for?: string }>;
}) {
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
          Download
        </span>
        <h1
          className="mt-3 font-['Fredoka'] font-bold leading-[1.06] tracking-[-0.03em] text-[#0D1F1C]"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
        >
          Get the TaskLync app
        </h1>
        <p className="mt-3 font-['Poppins'] text-[15px] leading-[1.75] text-[rgba(13,31,28,0.55)]">
          Choose the app that fits you. Pakistan&apos;s trusted home service platform, now serving Faisalabad.
        </p>
      </div>
      <DownloadExperience initialAudience={audience} />
    </main>
  );
}