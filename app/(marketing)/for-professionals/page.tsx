import { getTranslations } from "next-intl/server";

import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import PlatformBenefits from "@/components/sections/PlatformBenefits";
import ProfessionalsHero from "@/components/sections/ProfessionalsHero";
import ProSteps from "@/components/sections/ProSteps";
import LaunchCTA from "@/components/sections/LaunchCTA";

import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "@/lib/seo/schemas";

export async function generateMetadata() {
  const t = await getTranslations("professionalsPage");

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/for-professionals",
  });
}

export default function Page() {
  const schema = buildSchemaGraph([
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "For Professionals", url: "/for-professionals" },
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

      <ProfessionalsHero />

      <section className="bg-[#F7F7F5] pt-12">
        <div className="w-full">
          <ProSteps />
          <LaunchCTA />
          <PlatformBenefits />
          <FAQ />
          <FinalCTA />
        </div>
      </section>
    </main>
  );
}