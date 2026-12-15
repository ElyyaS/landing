import Image from "next/image";
import { LinksPanel } from "@/components/common/links/LinksPanel";
import { HomeSystemsHeader } from "./HomeNavigation";
import "./home.css";

export function HomeSystemsSection() {
  return (
    <section
      id="systems"
      data-scroll-section
      className="w-full min-h-svak mx-auto p-0 scroll-mt-0 max-[767px]:min-h-0"
      dir="rtl"
      aria-labelledby="systems-heading"
    >
      <div className="home-systems-layout">
        <div className="home-systems-visual" aria-hidden="true">
          <Image
            src="/hero/besat-premium.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            quality={78}
            draggable={false}
            className="pointer-events-none select-none object-cover object-center"
          />
          <div className="home-systems-visual-shade" />
        </div>

        <div className="home-systems-content">
          <h2 id="systems-heading" className="sr-only">
            سامانه‌های مجموعه بعثت
          </h2>

          <HomeSystemsHeader />

          <LinksPanel />
        </div>
      </div>
    </section>
  );
}
