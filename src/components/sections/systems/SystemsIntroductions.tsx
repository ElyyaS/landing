"use client";

import { useCallback, useEffect, useState } from "react";

import { portalSystems } from "@/data/systems";
import { SystemIntroductionCard } from "./SystemIntroductionCard";
import { SystemsIntroductionsSlider } from "./SystemsIntroductionsSlider";

const HASH_PREFIX = "system-intro-";

export function SystemsIntroductions() {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = portalSystems.length;

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    if (total === 0) return;

    const getHashIndex = () => {
      let id: string;

      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return -1;
      }

      if (!id.startsWith(HASH_PREFIX)) return -1;

      return portalSystems.findIndex(
        (system) => `${HASH_PREFIX}${system.id}` === id,
      );
    };

    const resolveHash = () => {
      const index = getHashIndex();

      if (index !== -1) {
        setActiveIndex(index);
      }
    };

    const handleSlideSelection = (event: Event) => {
      const customEvent = event as CustomEvent<{
        id?: string;
      }>;

      const id = customEvent.detail?.id;

      if (!id) return;

      const index = portalSystems.findIndex(
        (system) => `${HASH_PREFIX}${system.id}` === id,
      );

      if (index !== -1) {
        setActiveIndex(index);
      }
    };

    // Handle a direct URL or an initial browser hash.
    resolveHash();

    // Receive slide selection from the central navigator.
    window.addEventListener("systems:intro-select", handleSlideSelection);

    // Keep the selected slide synchronized with browser history.
    window.addEventListener("popstate", resolveHash);
    window.addEventListener("hashchange", resolveHash);

    return () => {
      window.removeEventListener("systems:intro-select", handleSlideSelection);

      window.removeEventListener("popstate", resolveHash);
      window.removeEventListener("hashchange", resolveHash);
    };
  }, [total]);

  if (total === 0) return null;

  return (
    <section
      id="systems-introduction"
      data-scroll-section
      dir="rtl"
      aria-labelledby="systems-introduction-heading"
      className="si-section"
    >
      <header className="si-section-heading">
        <h2 id="systems-introduction-heading">
          آشنایی با سامانه‌های <span>بعثت</span>
        </h2>
      </header>

      <SystemsIntroductionsSlider
        activeIndex={activeIndex}
        onChange={goToSlide}
        labels={portalSystems.map((system) => system.title)}
        ariaLabel="معرفی سامانه‌های بعثت"
      >
        {portalSystems.map((system) => (
          <SystemIntroductionCard key={system.id} system={system} />
        ))}
      </SystemsIntroductionsSlider>
    </section>
  );
}
