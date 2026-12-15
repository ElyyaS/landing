"use client";

import { useCallback, useEffect, useRef } from "react";

const sectionSelector = "[data-scroll-section]";
const keyboardIgnoredSelector =
  'input, textarea, select, button, a[href], [role="menu"], [role="menuitem"], [role="button"], [role="slider"], [role="listbox"], [role="combobox"], [contenteditable="true"], [tabindex]:not([tabindex="-1"]), .bm-root, .theme-mobile-drawer-panel';
const wheelIgnoredSelector =
  'input, textarea, select, [contenteditable="true"], .bm-root, .theme-mobile-drawer-panel';

function getSections() {
  return Array.from(document.querySelectorAll<HTMLElement>(sectionSelector));
}

function getTargetTop(element: HTMLElement) {
  return Math.max(0, window.scrollY + element.getBoundingClientRect().top);
}

function getScrollMarginTop(element: HTMLElement) {
  const scrollMarginTop = Number.parseFloat(
    window.getComputedStyle(element).scrollMarginTop,
  );

  return Number.isFinite(scrollMarginTop) ? scrollMarginTop : 0;
}

function getSectionTop(element: HTMLElement) {
  const targetTop = getTargetTop(element);

  if (element.id === "systems-introduction") {
    const isMobile = window.matchMedia("(max-width: 700px)").matches;

    if (isMobile) {
      const header = document.querySelector<HTMLElement>(".home-site-header");
      const headerBottom = header?.getBoundingClientRect().bottom ?? 0;

      return Math.max(0, targetTop - headerBottom);
    }

    return Math.max(0, targetTop);
  }

  return Math.max(0, targetTop - getScrollMarginTop(element));
}

function scrollToElement(element: HTMLElement) {
  window.scrollTo({
    top: getSectionTop(element),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}
function getActiveIndex(sections: HTMLElement[]) {
  const scrollPosition = window.scrollY + 1;
  let activeIndex = 0;

  sections.forEach((section, index) => {
    if (getSectionTop(section) <= scrollPosition) {
      activeIndex = index;
    }
  });

  return activeIndex;
}

function shouldIgnoreKeyboard(event: KeyboardEvent) {
  const target = event.target;

  return (
    target instanceof Element &&
    target.closest(keyboardIgnoredSelector) !== null
  );
}

function shouldIgnoreWheel(event: WheelEvent) {
  const target = event.target;

  return (
    target instanceof Element && target.closest(wheelIgnoredSelector) !== null
  );
}

export function SectionScrollNavigator() {
  const keyboardLockRef = useRef(false);
  const keyboardUnlockTimerRef = useRef<number | null>(null);
  const wheelLockRef = useRef(false);
  const wheelUnlockTimerRef = useRef<number | null>(null);

  const releaseKeyboardLock = useCallback(() => {
    keyboardLockRef.current = false;

    if (keyboardUnlockTimerRef.current) {
      window.clearTimeout(keyboardUnlockTimerRef.current);
      keyboardUnlockTimerRef.current = null;
    }
  }, []);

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
      const anchor = origin?.closest(
        "a[href^='#']",
      ) as HTMLAnchorElement | null;
      const href = anchor?.getAttribute("href");

      if (!anchor || !href || href === "#") return;

      const targetId = href.slice(1);
      const target = document.getElementById(targetId);

      if (!target) return;

      event.preventDefault();
      window.history.pushState(null, "", href);

      if (targetId.startsWith("system-intro-")) {
        const section = document.getElementById("systems-introduction");

        window.dispatchEvent(
          new CustomEvent("systems:intro-select", {
            detail: { id: targetId },
          }),
        );

        if (section) {
          scrollToElement(section);
        }

        return;
      }

      scrollToElement(target);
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

      const currentTop = getSectionTop(currentSection);
      const currentBottom = Math.max(
        currentTop,
        currentTop + currentSection.offsetHeight - window.innerHeight,
      );
      const tolerance = 36;
      const atStart = window.scrollY <= currentTop + tolerance;
      const atEnd = window.scrollY >= currentBottom - tolerance;
      const fitsViewport =
        currentSection.offsetHeight <= window.innerHeight + 48;
      const direction = event.deltaY > 0 ? 1 : -1;
      const canMove =
        direction > 0
          ? currentIndex < sections.length - 1 &&
            (fitsViewport ? atStart : atEnd)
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
        releaseKeyboardLock();
      }, 1400);
    };

    let scrollFrame = 0;

    const updateSectionHash = () => {
      if (scrollFrame) return;

      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;

        const sections = getSections();
        if (!sections.length) return;

        const activeIndex = getActiveIndex(sections);
        const activeSection = sections[activeIndex];

        if (!activeSection?.id) return;

        const nextHash = `#${activeSection.id}`;

        if (window.location.hash === nextHash) return;

        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}${nextHash}`,
        );
      });
    };

    document.addEventListener("click", handleInternalAnchorClick);
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("scrollend", releaseKeyboardLock);
    window.addEventListener("scroll", updateSectionHash, { passive: true });

    return () => {
      document.removeEventListener("click", handleInternalAnchorClick);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("scrollend", releaseKeyboardLock);

      window.removeEventListener("scroll", updateSectionHash);

      if (scrollFrame) {
        window.cancelAnimationFrame(scrollFrame);
      }

      if (keyboardUnlockTimerRef.current) {
        window.clearTimeout(keyboardUnlockTimerRef.current);
      }

      if (wheelUnlockTimerRef.current) {
        window.clearTimeout(wheelUnlockTimerRef.current);
      }
    };
  }, [releaseKeyboardLock, scrollToIndex]);

  return null;
}
