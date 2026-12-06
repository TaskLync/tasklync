import { getTranslations } from "next-intl/server";

import AboutHero from "@/components/sections/about/AboutHero";
import CompanyValues from "@/components/sections/about/CompanyValues";
import FoundingStory from "@/components/sections/about/FoundingStory";
import MissionStatement from "@/components/sections/about/MissionStatement";
import FinalCTA from "@/components/sections/FinalCTA";

import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "@/lib/seo/schemas";

export async function generateMetadata() {
  const t = await getTranslations("aboutPage");

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/about",
  });
}

export default function AboutPage() {
  const schema = buildSchemaGraph([
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "About", url: "/about" },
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

      <AboutHero />

      <FoundingStory />
      <MissionStatement />
      <CompanyValues />
      <FinalCTA />
    </main>
  );
}