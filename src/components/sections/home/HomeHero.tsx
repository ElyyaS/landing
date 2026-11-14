import { ArrowDown, BookOpenCheck, LayoutGrid, Sparkles } from "lucide-react";
import Hero from "@/components/common/media/Hero";
import "./home.css";

export function HomeHero() {
  return (
    <section
      id="home"
      data-scroll-section
      className="home-hero"
      aria-labelledby="home-hero-heading"
    >
      <Hero className="home-hero-media" />

      <div className="home-hero-atmosphere" aria-hidden="true">
        <span className="home-hero-orbit home-hero-orbit--outer" />
        <span className="home-hero-orbit home-hero-orbit--inner" />

        <span className="home-hero-glide home-hero-glide--systems">
          <LayoutGrid size={18} strokeWidth={1.7} />
          <span>سامانه‌ها</span>
        </span>

        <span className="home-hero-glide home-hero-glide--learning">
          <BookOpenCheck size={17} strokeWidth={1.7} />
          <span>یادگیری</span>
        </span>

        <span className="home-hero-glide home-hero-glide--spark">
          <Sparkles size={18} strokeWidth={1.7} />
        </span>
      </div>

      <h1 id="home-hero-heading" className="sr-only">
        سامانه‌های مجموعه بعثت
      </h1>

      <a
        href="#systems"
        className="home-hero-scroll"
        aria-label="رفتن به بخش سامانه‌ها"
      >
        <span>مشاهده سامانه‌ها</span>
        <ArrowDown size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
