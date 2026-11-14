import { portalSystems } from "@/data/systems";
import { SystemIntroductionCard } from "./SystemIntroductionCard";

export function SystemsIntroductions() {
  return (
    <section
      id="systems-introduction"
      data-scroll-section
      dir="rtl"
      aria-labelledby="systems-introduction-heading"
      className="si-section"
    >
      <div className="si-section-heading">
        <div>
          <h2 id="systems-introduction-heading">
            آشنایی با سامانه‌های <span>بعثت</span>
          </h2>
        </div>
      </div>
      <div className="si-card-list">
        {portalSystems.map((system, index) => (
          <SystemIntroductionCard
            key={system.id}
            system={system}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
