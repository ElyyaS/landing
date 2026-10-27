import { portalSystems } from "@/data/systems";
import { QuickLinkCard } from "./QuickLinkCard";

export function QuickLinksPanel() {
  return (
    <section className="quick-section" aria-labelledby="systems-heading">
      <div className="section-kicker">
        <span />
        دسترسی سریع و آسان
      </div>

      <h2 id="systems-heading">
        سامانه‌های <em>مجموعه بعثت</em>
      </h2>

      <p className="section-description">
        تمام خدمات و سامانه‌های مورد نیاز شما، در یک نقطه و با دسترسی ساده.
      </p>

      <nav className="systems-grid" aria-label="سامانه‌های مجموعه بعثت">
        {portalSystems.map((system, index) => (
          <QuickLinkCard key={system.id} system={system} index={index} />
        ))}
      </nav>

      <p className="placeholder-note">
        عنوان‌ها و لینک‌های این بخش نمونه هستند و پس از تأیید اطلاعات تکمیل
        می‌شوند.
      </p>
    </section>
  );
}
