import { getTranslations } from "next-intl/server";

import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import HowItWorksHero from "@/components/sections/HowitWorkHero";
import HowItWorks from "@/components/sections/HowItWorks";
import ProSteps from "@/components/sections/ProSteps";
import LaunchCTA from "@/components/sections/LaunchCTA";

import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "@/lib/seo/schemas";

export async function generateMetadata() {
  const t = await getTranslations("howItWorksPage");

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/how-it-works",
  });
}

export default function HowItWorksPage() {
  const schema = buildSchemaGraph([
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "How It Works", url: "/how-it-works" },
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

      <HowItWorksHero />

      <HowItWorks />
      <ProSteps />
      <LaunchCTA />
      <FAQ />
      <FinalCTA />
    </main>
  );
}