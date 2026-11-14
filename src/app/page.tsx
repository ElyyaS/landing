import { SectionScrollNavigator } from "@/components/common/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { BranchesSection } from "@/components/sections/branches";
import {
  HomeHeader,
  HomeHero,
  HomeInfoSection,
  HomeSystemsSection,
} from "@/components/sections/home";
import { SystemsIntroductions } from "@/components/sections/systems";
import { portalSystems } from "@/data/systems";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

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
    itemListElement: portalSystems.map((system, index) => ({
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
        <HomeHero />

        <HomeSystemsSection />

        <SystemsIntroductions />

        <BranchesSection />

        <HomeInfoSection
          id="contact-us"
          eyebrow="ارتباط با مجموعه"
          title="تماس با ما"
          description="برای ارتباط با مجموعه بعثت، اطلاعات و مسیرهای ارتباطی این بخش در همین صفحه تکمیل خواهد شد."
          status="اطلاعات تماس در حال آماده‌سازی"
        />

        <HomeInfoSection
          id="cooperation"
          eyebrow="همراهی و توسعه"
          title="همکاری با ما"
          description="اگر ایده یا پیشنهادی برای توسعه خدمات آموزشی و سامانه‌های مجموعه دارید، جزئیات همکاری به‌زودی در همین بخش ارائه می‌شود."
          status="مسیر همکاری به‌زودی فعال می‌شود"
        />

        <SectionScrollNavigator />
      </main>
    </>
  );
}
