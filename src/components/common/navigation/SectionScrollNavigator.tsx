"use client";

import { useCallback, useEffect, useRef } from "react";

const sectionSelector = "[data-scroll-section]";

function getSections() {
  return Array.from(
    document.querySelectorAll<HTMLElement>(sectionSelector),
  );
}

function getTargetTop(element: HTMLElement) {
  return Math.max(
    0,
    window.scrollY + element.getBoundingClientRect().top,
  );
}

function getScrollMarginTop(element: HTMLElement) {
  const scrollMarginTop = Number.parseFloat(
    window.getComputedStyle(element).scrollMarginTop,
  );

  return Number.isFinite(scrollMarginTop) ? scrollMarginTop : 0;
}

function scrollToElement(element: HTMLElement) {
  window.scrollTo({
    top: Math.max(0, getTargetTop(element) - getScrollMarginTop(element)),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

function getActiveIndex(sections: HTMLElement[]) {
  const probe = window.scrollY + 24;
  let activeIndex = 0;

  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top + window.scrollY <= probe) {
      activeIndex = index;
    }
  });

  return activeIndex;
}

function shouldIgnoreKeyboard(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null;

  return Boolean(
    target?.closest(
      "input, textarea, select, [contenteditable=\"true\"], .bm-root, .theme-mobile-drawer-panel",
    ),
  );
}

function shouldIgnoreWheel(event: WheelEvent) {
  const target = event.target as HTMLElement | null;

  return Boolean(
    target?.closest(
      "input, textarea, select, [contenteditable=\"true\"], .bm-root, .theme-mobile-drawer-panel",
    ),
  );
}

export function SectionScrollNavigator() {
  const keyboardLockRef = useRef(false);
  const keyboardUnlockTimerRef = useRef<number | null>(null);
  const wheelLockRef = useRef(false);
  const wheelUnlockTimerRef = useRef<number | null>(null);

  const scrollToIndex = useCallback((index: number) => {
    const sections = getSections();
    const target = sections[index];

    if (!target) return;

    scrollToElement(target);
  }, []);

  useEffect(() => {
    const handleInternalAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }

      const origin = event.target as HTMLElement | null;
      const anchor = origin?.closest("a[href^='#']") as HTMLAnchorElement | null;
      const href = anchor?.getAttribute("href");

      if (!anchor || !href || href === "#") return;

      const target = document.getElementById(href.slice(1));

      if (!target) return;

      event.preventDefault();
      scrollToElement(target);
      window.history.pushState(null, "", href);
    };

    const handleWheel = (event: WheelEvent) => {
      if (
        !event.deltaY ||
        shouldIgnoreWheel(event) ||
        window.matchMedia("(max-width: 700px)").matches
      ) {
        return;
      }

      const sections = getSections();
      const currentIndex = getActiveIndex(sections);
      const currentSection = sections[currentIndex];

      if (!currentSection) return;

      const currentTop = getTargetTop(currentSection);
      const currentBottom = Math.max(
        currentTop,
        currentTop + currentSection.offsetHeight - window.innerHeight,
      );
      const tolerance = 36;
      const atStart = window.scrollY <= currentTop + tolerance;
      const atEnd = window.scrollY >= currentBottom - tolerance;
      const fitsViewport = currentSection.offsetHeight <= window.innerHeight + 48;
      const direction = event.deltaY > 0 ? 1 : -1;
      const canMove = direction > 0
        ? currentIndex < sections.length - 1 && (fitsViewport ? atStart : atEnd)
        : currentIndex > 0 && atStart;

      if (!canMove) return;

      if (wheelLockRef.current) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      wheelLockRef.current = true;
      scrollToIndex(currentIndex + direction);

      if (wheelUnlockTimerRef.current) {
        window.clearTimeout(wheelUnlockTimerRef.current);
      }

      wheelUnlockTimerRef.current = window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 850);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.repeat ||
        shouldIgnoreKeyboard(event) ||
        (event.key !== "ArrowUp" && event.key !== "ArrowDown")
      ) {
        return;
      }

      const sections = getSections();
      const currentIndex = getActiveIndex(sections);
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const targetIndex = currentIndex + direction;

      if (
        !sections.length ||
        keyboardLockRef.current ||
        !sections[targetIndex]
      ) {
        return;
      }

      event.preventDefault();
      keyboardLockRef.current = true;
      scrollToIndex(targetIndex);

      if (keyboardUnlockTimerRef.current) {
        window.clearTimeout(keyboardUnlockTimerRef.current);
      }

      keyboardUnlockTimerRef.current = window.setTimeout(() => {
        keyboardLockRef.current = false;
      }, 700);
    };

    document.addEventListener("click", handleInternalAnchorClick);
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("click", handleInternalAnchorClick);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);

      if (keyboardUnlockTimerRef.current) {
        window.clearTimeout(keyboardUnlockTimerRef.current);
      }

      if (wheelUnlockTimerRef.current) {
        window.clearTimeout(wheelUnlockTimerRef.current);
      }
    };
  }, [scrollToIndex]);

  return null;
}
