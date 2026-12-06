// app/(marketing)/contact/page.tsx
import { getTranslations } from "next-intl/server";

import ContactHero from "@/components/sections/contact/ContactHero";
import ContactTypeSelector from "@/components/sections/contact/ContactTypeSelector";
import { ContactHeroSection } from "@/components/sections/contact/ContactHeroSection";
import { getPublicForms } from "@/lib/forms/server";

import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "@/lib/seo/schemas";

export const revalidate = 60;

export async function generateMetadata() {
  const t = await getTranslations("contactPage");

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/contact",
  });
}

export default async function ContactPage() {
  const forms = await getPublicForms("support,inquiry");

  const schema = buildSchemaGraph([
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Contact", url: "/contact" },
    ]),
  ]);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ContactHeroSection />
      <ContactHero />
      <ContactTypeSelector forms={forms} />
    </main>
  );
}