import { getTranslations } from "next-intl/server";

import FAQ from "@/components/sections/FAQ";
import Features from "@/components/sections/Features";
import FinalCTA from "@/components/sections/FinalCTA";
import ForProfessionalsPage from "@/components/sections/ForProfessionals";
import { HomeHero } from "@/components/sections/HomeHero";
import HowItWorks from "@/components/sections/HowItWorks";
import SocialProof from "@/components/sections/SocialProof";
import LaunchCTA from "@/components/sections/LaunchCTA";

import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/lib/seo/schemas";
import { buildSchemaGraph } from "@/lib/seo/schemas";

export async function generateMetadata() {
  const t = await getTranslations("homePage");

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/",
  });
}

export default function HomePage() {
  const schema = buildSchemaGraph([
    buildOrganizationSchema(),
    buildWebsiteSchema(),
  ]);

  return (
    <>
      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />

      <main>
        <HomeHero/>
        <SocialProof />
        <HowItWorks />
        <Features />
        <ForProfessionalsPage />
        <LaunchCTA />
        <FAQ />
        <FinalCTA />
      </main>
    </>
  );
}