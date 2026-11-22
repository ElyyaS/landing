"use client";

import { useEffect } from "react";

export function HomeNavigationObserver() {
  useEffect(() => {
    const section = document.getElementById("systems");
    const homeHeader = document.querySelector<HTMLElement>(".home-site-header");
    const systemsHeaderSlot = document.querySelector<HTMLElement>(
      ".home-systems-header-slot",
    );

    if (!section || !homeHeader || !systemsHeaderSlot) return;

    const update = (active: boolean) => {
      homeHeader.classList.toggle("is-systems-collapsed", active);
      systemsHeaderSlot.classList.toggle("is-active", active);
      systemsHeaderSlot.setAttribute("aria-hidden", String(!active));
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        update(Boolean(entry?.isIntersecting && entry.intersectionRatio > 0.25));
      },
      {
        threshold: [0, 0.25, 0.6, 1],
        rootMargin: "-12% 0px -12% 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return null;
}
