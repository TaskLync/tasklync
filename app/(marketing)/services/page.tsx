import { getTranslations } from "next-intl/server";

import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import HowItWorks from "@/components/sections/HowItWorks";
import ServiceCategoryGrid from "@/components/sections/ServiceCategoryGrid";
import ServicesHero from "@/components/sections/ServiceHero";
import LaunchCTA from "@/components/sections/LaunchCTA";

import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  buildBreadcrumbSchema,
} from "@/lib/seo/schemas";

export async function generateMetadata() {
  const t = await getTranslations("servicesPage");

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/services",
  });
}

export default function Page() {
  const schema = buildSchemaGraph([
    buildBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Services", url: "/services" },
    ]),
  ]);

  return (
    <main>
      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
      <ServicesHero />
      <section className="bg-[#F7F7F5]">
        <div className="w-full">
          <ServiceCategoryGrid />
          <HowItWorks />
          <LaunchCTA />
          <FAQ />
          <FinalCTA />
        </div>
      </section>
    </main>
  );
}