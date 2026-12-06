import { getTranslations } from "next-intl/server";

import PressKit from "@/components/sections/press/PressKit";
import PressMentions from "@/components/sections/press/PressMentions";
import CompanyBoilerplate from "@/components/sections/press/CompanyBoilerplate";
import PressKitHero from "@/components/sections/press/PressKitHero";

import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "@/lib/seo/schemas";

export async function generateMetadata() {
  const t = await getTranslations("pressPage");

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/press",
  });
}

export default function PressPage() {
  const schema = buildSchemaGraph([
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Press", url: "/press" },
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

      <PressKitHero />
      <PressKit />
      <PressMentions />
      <CompanyBoilerplate />
    </main>
  );
}