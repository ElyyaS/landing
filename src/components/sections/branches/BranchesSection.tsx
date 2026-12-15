
"use client";

import { useEffect, useState } from "react";
import { BranchDetails } from "./BranchDetails";
import type { Branch } from "./types";
import styles from "./BranchesSection.module.css";

type BranchMapComponent = (typeof import("./BranchMap"))["default"];

type DeferredBranchMapProps = {
  onBranchClick: (branch: Branch) => void;
  onReset: () => void;
};

function DeferredBranchMap({
  onBranchClick,
  onReset,
}: DeferredBranchMapProps) {
  const [MapComponent, setMapComponent] =
    useState<BranchMapComponent | null>(null);

  useEffect(() => {
    let active = true;

    import("./BranchMap").then(({ default: BranchMap }) => {
      if (active) {
        setMapComponent(() => BranchMap);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  if (!MapComponent) {
    return (
      <div className="h-full min-h-0 w-full bg-[#040b11]" aria-hidden="true">
        <div className="bm-viewport h-full min-h-0 w-full" />
      </div>
    );
  }

  return (
    <MapComponent
      onBranchClick={onBranchClick}
      onReset={onReset}
    />
  );
}

export function BranchesSection() {
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);

  useEffect(() => {
    const mapShell = document.getElementById("about-us");

    if (!mapShell) return;

    if (!("IntersectionObserver" in window)) {
      const loadTimer = globalThis.setTimeout(
        () => setShouldLoadMap(true),
        0,
      );

      return () => globalThis.clearTimeout(loadTimer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        setShouldLoadMap(true);
        observer.disconnect();
      },
      { rootMargin: "800px 0px" },
    );

    observer.observe(mapShell);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedBranch) return;

    const section = document.getElementById("about-us");
    if (!section) return;

    const frame = window.requestAnimationFrame(() => {
      const isMobile = window.matchMedia("(max-width: 640px)").matches;

      const headerOffset = isMobile
        ? (document.querySelector(".home-site-header")?.getBoundingClientRect()
            .height ?? 0)
        : 0;

      const gap = isMobile ? 12 : 0;

      const targetPosition =
        section.getBoundingClientRect().top +
        window.scrollY -
        headerOffset -
        gap;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [selectedBranch]);

  return (
    <section
      id="about-us"
      data-scroll-section
      aria-labelledby="branches-heading"
      className={[
        "box-border grid w-full min--0 grid-cols-1 gap-4 px-3 pt-5 pb-7 transition-[grid-template-columns] duration-500 ease-in-out max-[640px]:h-[calc(100svh-var(--site-header-offset)-20px)] max-[640px]:scroll-mt-[calc(var(--site-header-offset)+4px)] max-[640px]:gap-3 max-[640px]:px-3 max-[640px]:pt-0 max-[640px]:pb-4 min-[641px]:gap-6 min-[641px]:px-6 min-[641px]:pt-6 min-[641px]:pb-8 min-[1024px]:h-svh min-[1024px]:min-h-[500px] min-[1024px]:gap-0 min-[1024px]:px-0 min-[1024px]:pt-[var(--site-header-offset)] min-[1024px]:pb-0",
        selectedBranch
          ? "min-[1024px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
          : "min-[1024px]:grid-cols-[minmax(0,1fr)]",
        selectedBranch ? styles.mobileSelected : "",
      ].join(" ")}
    >
      <h2 id="branches-heading" className="sr-only">
        واحدهای آموزشی مجموعه بعثت در مشهد
      </h2>

      <div
        className={`${styles.mapShell} w-full min-w-0 min-h-[400px] h-[clamp(400px,58svh,540px)] overflow-hidden rounded-[20px] border border-border bg-[#040b11] shadow-[0_16px_42px_var(--shadow-color)] max-[640px]:bg-[var(--background)] max-[640px]:h-full max-[640px]:min-h-0 max-[640px]:rounded-2xl min-[641px]:h-[clamp(480px,64svh,620px)] min-[641px]:min-h-[480px] min-[641px]:rounded-3xl min-[1024px]:h-full min-[1024px]:min-h-0 min-[1024px]:rounded-none min-[1024px]:border-0 min-[1024px]:shadow-none`}
      >
        {shouldLoadMap ? (
          <DeferredBranchMap
            onBranchClick={setSelectedBranch}
            onReset={() => setSelectedBranch(null)}
          />
        ) : (
          <div
            className="h-full min-h-0 w-full bg-[#040b11]"
            aria-hidden="true"
          >
            <div className="bm-viewport h-full min-h-0 w-full" />
          </div>
        )}
      </div>

      {selectedBranch && (
        <div
          className={`${styles.detailsShell} flex min-w-0 overflow-hidden rounded-[20px] border border-border bg-surface min-[641px]:rounded-3xl min-[1024px]:rounded-none min-[1024px]:border-0`}
        >
          <BranchDetails
            key={selectedBranch.id}
            branch={selectedBranch}
            onBack={() => setSelectedBranch(null)}
          />
        </div>
      )}
    </section>
  );
}
