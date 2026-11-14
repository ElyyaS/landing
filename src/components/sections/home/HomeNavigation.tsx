"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/common/header/Header";

function useSystemsSectionActive() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const section = document.getElementById("systems");

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(Boolean(entry?.isIntersecting && entry.intersectionRatio > 0.25));
      },
      {
        threshold: [0, 0.25, 0.6, 1],
        rootMargin: "-12% 0px -12% 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return active;
}

export function HomeHeader() {
  const systemsActive = useSystemsSectionActive();

  return (
    <Header
      className={`home-hero-header home-site-header ${
        systemsActive ? "is-systems-collapsed" : ""
      }`}
    />
  );
}

export function HomeSystemsHeader() {
  const systemsActive = useSystemsSectionActive();

  return (
    <div
      className={`home-systems-header-slot ${systemsActive ? "is-active" : ""}`}
      aria-hidden={!systemsActive}
    >
      <Header compact className="home-systems-header" />
    </div>
  );
}
