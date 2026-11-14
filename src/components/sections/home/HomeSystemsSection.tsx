import { LinksPanel } from "@/components/common/links/LinksPanel";
import { ThemeImage } from "@/components/common/theme/ThemeImage";
import { HomeSystemsHeader } from "./HomeNavigation";
import "./home.css";

export function HomeSystemsSection() {
  return (
    <section
      id="systems"
      data-scroll-section
      className="home-systems-section"
      dir="rtl"
      aria-labelledby="systems-heading"
    >
      <div className="home-systems-layout">
        <div className="home-systems-visual" aria-hidden="true">
          <ThemeImage
            lightSrc="/hero/besat-premium-light.webp"
            darkSrc="/hero/besat-premium-dark.webp"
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
