import { portalSystems } from "@/data/systems";
import { LinkCard } from "./LinkCard";

export function LinksPanel() {
  return (
    <div className="theme-links-panel mx-auto flex w-full max-w-[690px] flex-col">
      <nav
        className="theme-links-grid grid w-full grid-cols-1 gap-[clamp(8px,1.4dvh,16px)]"
        aria-label="سامانه‌های مجموعه بعثت"
      >
        {portalSystems.map((system, index) => (
          <LinkCard key={system.id} system={system} index={index} />
        ))}
      </nav>
    </div>
  );
}
