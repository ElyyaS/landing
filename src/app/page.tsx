import { BrandHeader } from "@/components/BrandHeader";
import CityMap from "@/components/city-map/CityMap";
import { QuickLinksPanel } from "@/components/quick-links/QuickLinksPanel";

export default function Home() {
  return (
    <main className="landing">
      <section className="brand-panel" aria-labelledby="page-title">
        <BrandHeader />
        <div className="brand-intro">
          <span className="eyebrow">یک مسیر، فرصت‌های بی‌شمار</span>
          <h1 id="page-title">
            مجموعه آموزشی بعثت
            <br />
          </h1>
          <p>
            درگاهی یکپارچه برای دسترسی آسان‌تر به خدمات و سامانه‌های مجموعه
            بعثت.
          </p>
        </div>
        <CityMap />
        <div className="brand-footer">
          <span>بعثت · در کنار هم</span>
          <span className="footer-line" />
        </div>
      </section>
      <section className="links-panel">
        <header className="top-nav" aria-label="پیوندهای اطلاعاتی">
          <span className="nav-brand">درگاه خدمات</span>
          <nav aria-label="منوی اصلی">
            <span title="پیوند درباره ما پس از دریافت آدرس فعال می‌شود">
              درباره ما
            </span>
            <span title="پیوند پشتیبانی پس از دریافت آدرس فعال می‌شود">
              پشتیبانی
            </span>
          </nav>
        </header>
        <QuickLinksPanel />
        <footer className="light-footer">
          <span>© 2026 مجموعه بعثت</span>
          <span>نسخه اولیه · فاز یک</span>
        </footer>
      </section>
    </main>
  );
}
