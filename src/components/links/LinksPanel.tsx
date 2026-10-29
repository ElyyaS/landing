import { portalSystems } from "@/data/systems";
import { LinkCard } from "./LinkCard";

export function LinksPanel() {
  return (
    <section
      className="m-auto w-full max-w-[690px]"
      aria-labelledby="systems-heading"
    >
      <nav
        className="mt-6 grid w-full grid-cols-1 gap-3 min-[761px]:mt-8 min-[761px]:gap-3.5"
        aria-label="سامانه‌های مجموعه بعثت"
      >
        {portalSystems.map((system, index) => (
          <LinkCard key={system.id} system={system} index={index} />
        ))}
      </nav>
    </section>
  );
}
