import { portalSystems } from "@/data/systems";
import { QuickLinkCard } from "./LinkCard";

export function QuickLinksPanel() {
  return (
    <section className="quick-section" aria-labelledby="systems-heading">
      <nav className="systems-grid" aria-label="سامانه‌های مجموعه بعثت">
        {portalSystems.map((system, index) => (
          <QuickLinkCard key={system.id} system={system} index={index} />
        ))}
      </nav>
    </section>
  );
}
