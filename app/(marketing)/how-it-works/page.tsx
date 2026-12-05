import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import HowItWorksHero from "@/components/sections/HowitWorkHero";
import HowItWorks from "@/components/sections/HowItWorks";
import PageHero from "@/components/sections/PageHero";
import ProSteps from "@/components/sections/ProSteps";
import LaunchCTA from "@/components/sections/LaunchCTA";

import { generateMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "@/lib/seo/schemas";

export const metadata = generateMetadata({
  title: "How TaskLync Works | Vetted Home Service Professionals",
  description:
    "TaskLync connects homeowners with licensed, background-checked professionals. Learn how the platform works for both homeowners and service professionals.",
  path: "/how-it-works",
});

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

      <HowItWorksHero/>

      <HowItWorks />
      <ProSteps />
      <LaunchCTA />
      <FAQ />
      <FinalCTA />
    </main>
  );
}