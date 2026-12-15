import { ArrowDown } from "lucide-react";
import Hero from "@/components/common/media/Hero";
import { HeroDecorations } from "./HeroDecorations";
import "./home.css";

export function HomeHero() {
  return (
    <section
      id="home"
      data-scroll-section
      className="relative grid min-h-[100svh] overflow-hidden isolate place-items-center bg-[var(--background)]"
      aria-labelledby="home-hero-heading"
    >
      <Hero className="home-hero-media" />

      <HeroDecorations />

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
