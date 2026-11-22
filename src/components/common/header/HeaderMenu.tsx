"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { MobileNavigationDrawer } from "@/components/common/navigation/MobileNavigationDrawer";
import { DesktopSystemsDropdown } from "./DesktopSystemsDropdown";
import { navigationLinks } from "./navigation";

type HeaderMenuProps = {
  compact: boolean;
};

export function HeaderMenu({ compact }: HeaderMenuProps) {
  const [open, setOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const systemsMenuContainerRef = useRef<HTMLDivElement>(null);

  const closeDrawer = useCallback(() => setOpen(false), []);
  const closeDesktopMenu = useCallback(() => setDesktopOpen(false), []);

  useEffect(() => {
    if (!compact) return;

    const mediaQuery = window.matchMedia("(min-width: 1280px)");
    const handleMediaChange = () => {
      setIsDesktop(mediaQuery.matches);
      if (!mediaQuery.matches) setDesktopOpen(false);
    };

    handleMediaChange();
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, [compact]);

  const desktopSystemsOpen = compact && isDesktop && desktopOpen;
  const mobileNavigationOpen = open && !desktopSystemsOpen;

  const handleMenuClick = () => {
    if (compact && isDesktop) {
      setDesktopOpen((current) => !current);
      return;
    }

    setOpen(true);
  };

  return (
    <>
      <div className="header-mobile-actions">
        <div
          ref={compact ? systemsMenuContainerRef : undefined}
          className={compact ? "theme-systems-menu-control" : undefined}
        >
          <button
            type="button"
            className={`theme-menu-button flex size-10 cursor-pointer items-center justify-center rounded-2xl xl:hidden ${compact ? "theme-systems-menu-button" : "bg-white ring-1 ring-gray-400"}`}
            onClick={handleMenuClick}
            aria-label={
              desktopSystemsOpen
                ? "\u0628\u0633\u062a\u0646 \u0641\u0647\u0631\u0633\u062a \u0633\u0627\u0645\u0627\u0646\u0647\u200c\u0647\u0627"
                : compact && isDesktop
                  ? "\u0628\u0627\u0632 \u06a9\u0631\u062f\u0646 \u0641\u0647\u0631\u0633\u062a \u0633\u0627\u0645\u0627\u0646\u0647\u200c\u0647\u0627"
                  : "\u0628\u0627\u0632 \u06a9\u0631\u062f\u0646 \u0645\u0646\u0648\u06cc \u0631\u0627\u0647\u0646\u0645\u0627"
            }
            aria-expanded={desktopSystemsOpen || open}
            aria-controls={
              compact && isDesktop
                ? "desktop-systems-navigation"
                : "mobile-navigation"
            }
          >
            <Menu
              size={24}
              strokeWidth={2}
              className="theme-menu-icon text-black"
            />
          </button>

          {compact && (
            <DesktopSystemsDropdown
              open={desktopSystemsOpen}
              onClose={closeDesktopMenu}
              containerRef={systemsMenuContainerRef}
              items={navigationLinks}
            />
          )}
        </div>
      </div>

      <MobileNavigationDrawer
        open={mobileNavigationOpen}
        items={navigationLinks}
        onClose={closeDrawer}
      />
    </>
  );
}
