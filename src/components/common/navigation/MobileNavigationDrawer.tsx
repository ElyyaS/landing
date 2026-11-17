"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";

export type MobileNavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type MobileNavigationDrawerProps = {
  open: boolean;
  items: readonly MobileNavigationItem[];
  onClose: () => void;
};

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNavigationDrawer({
  open,
  items,
  onClose,
}: MobileNavigationDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [isRendered, setIsRendered] = useState(open);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (open) {
      const openTimer = window.setTimeout(() => {
        setIsRendered(true);
        setIsClosing(false);
      }, 0);

      return () => window.clearTimeout(openTimer);
    }

    if (!isRendered) return;

    const closeFrame = window.requestAnimationFrame(() => {
      setIsClosing(true);
    });
    const closeTimer = window.setTimeout(() => {
      setIsRendered(false);
      setIsClosing(false);
    }, 320);

    return () => {
      window.cancelAnimationFrame(closeFrame);
      window.clearTimeout(closeTimer);
    };
  }, [isRendered, open]);

  useEffect(() => {
    if (!isRendered) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const previousBodyOverflowX = document.body.style.overflowX;
    const previousDocumentOverflowX = document.documentElement.style.overflowX;

    document.body.style.overflow = "hidden";
    document.body.style.overflowX = "hidden";
    document.documentElement.style.overflowX = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusableElements = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      );

      if (!focusableElements.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements.at(-1);

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.overflowX = previousBodyOverflowX;
      document.documentElement.style.overflowX = previousDocumentOverflowX;
      previousFocusRef.current?.focus();
    };
  }, [isRendered, onClose]);

  if (!isRendered || typeof document === "undefined") return null;

  return createPortal(
    <div
      className={`theme-mobile-drawer${isClosing ? " is-closing" : ""}`}
      role="presentation"
    >
      <button
        type="button"
        className="theme-mobile-drawer-scrim"
        aria-label="بستن منوی راهنما"
        onClick={onClose}
      />

      <section
        ref={drawerRef}
        className="theme-mobile-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-navigation-heading"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="theme-mobile-drawer-handle"
          aria-label="بستن منوی راهنما"
          onClick={onClose}
        >
          <span aria-hidden="true" />
        </button>

        <h2 id="mobile-navigation-heading" className="sr-only">
          منوی راهنما
        </h2>

        <nav
          aria-label="لینک‌های راهنما"
          className="flex w-full flex-col gap-3"
        >
          {items.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              onClick={onClose}
              className="theme-mobile-nav-link group flex min-h-[68px] w-full items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 text-gray-700 transition-all duration-200 hover:border-orange-200 hover:bg-orange-50 hover:text-[#173e70] active:scale-[0.98]"
            >
              <span className="flex items-center gap-3">
                <span className="theme-mobile-icon flex size-11 items-center justify-center rounded-xl bg-white text-[#315f96] shadow-sm transition-colors group-hover:bg-orange-100 group-hover:text-primary-2">
                  <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                </span>

                <span className="text-sm font-semibold">{label}</span>
              </span>

              <span className="text-gray-400 transition-transform group-hover:-translate-x-1 group-hover:text-primary-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    d="m15 18-6-6 6-6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          ))}
        </nav>
      </section>
    </div>,
    document.body,
  );
}
