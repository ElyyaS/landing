import { Footer } from "@/components/common/footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { BranchesSection } from "@/components/sections/branches";
import {
  CollaborationSection,
  ContactSection,
  HomeHeader,
  HomeHero,
  HomeSystemsSection,
} from "@/components/sections/home";
import { SectionScrollNavigator } from "@/components/common/navigation";
import { SystemsIntroductions } from "@/components/sections/systems";
import { portalSystems } from "@/data/systems";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

const activeSystems = portalSystems.filter(
  (system) => system.status === "active" && system.href,
);

const homePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "درگاه سامانه‌های مجموعه بعثت",
  description: SITE_DESCRIPTION,
  url: absoluteUrl("/"),
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl("/"),
  },
  mainEntity: {
    "@type": "ItemList",
    name: "سامانه‌های مجموعه بعثت",
    itemListElement: activeSystems.map((system, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: system.title,
      url: system.href,
    })),
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={homePageJsonLd} />

      <main className="home-page min-h-svh w-full min-w-0">
        <HomeHeader />

        <SectionScrollNavigator />

        <HomeHero />

        <HomeSystemsSection />

        <SystemsIntroductions />

        <BranchesSection />

        <ContactSection />

        <CollaborationSection />

      </main>

      <Footer />
    </>
  );
}
