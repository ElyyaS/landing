import { portalSystems } from "@/data/systems";
import { LinkCard } from "./LinkCard";

export function LinksPanel() {
  return (
    <section
      className="flex h-full min-h-0 w-full max-w-[690px] flex-col justify-center"
      aria-labelledby="systems-heading"
    >
      <nav
        className="grid w-full grid-cols-1 gap-[clamp(4px,1.4dvh,12px)] min-[761px]:gap-3.5"
        aria-label="سامانه‌های مجموعه بعثت"
      >
        {portalSystems.map((system, index) => (
          <LinkCard key={system.id} system={system} index={index} />
        ))}
      </nav>
    </section>
  );
}
