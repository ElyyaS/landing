"use client";

import { useEffect } from "react";
import { ArrowLeft, type LucideIcon } from "lucide-react";

export type DesktopNavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type DesktopSystemsDropdownProps = {
  open: boolean;
  onClose: () => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
  items: readonly DesktopNavigationItem[];
};

export function DesktopSystemsDropdown({
  open,
  onClose,
  containerRef,
  items,
}: DesktopSystemsDropdownProps) {
  useEffect(() => {
    if (!open) return;

    const closeWhenOutside = (event: PointerEvent | FocusEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        onClose();
      }
    };

    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      event.preventDefault();
      onClose();
      containerRef.current
        ?.querySelector<HTMLButtonElement>("button")
        ?.focus();
    };

    document.addEventListener("pointerdown", closeWhenOutside);
    document.addEventListener("focusin", closeWhenOutside);
    document.addEventListener("keydown", closeWithEscape);

    return () => {
      document.removeEventListener("pointerdown", closeWhenOutside);
      document.removeEventListener("focusin", closeWhenOutside);
      document.removeEventListener("keydown", closeWithEscape);
    };
  }, [containerRef, onClose, open]);

  return (
    <div
      id="desktop-systems-navigation"
      className={`theme-desktop-systems-dropdown${open ? " is-open" : ""}`}
      role="menu"
      aria-label="لینک‌های اصلی سایت"
      aria-hidden={!open}
    >
      <div className="theme-desktop-systems-dropdown-heading">
        <strong>منوی اصلی سایت</strong>
        <span className="theme-desktop-systems-dropdown-count">۵ بخش</span>
      </div>

      <div className="theme-desktop-systems-dropdown-list">
        {items.map(({ label, href, icon: Icon }) => (
          <a
            key={href}
            href={href}
            role="menuitem"
            tabIndex={open ? 0 : -1}
            className="theme-desktop-system-item group"
            onClick={onClose}
          >
            <span className="theme-desktop-system-item-icon" aria-hidden="true">
              <Icon size={18} strokeWidth={1.8} />
            </span>

            <span className="theme-desktop-system-item-copy">
              <strong>{label}</strong>
            </span>

            <ArrowLeft
              size={17}
              strokeWidth={1.8}
              className="theme-desktop-system-item-arrow"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>

    </div>
  );
}
