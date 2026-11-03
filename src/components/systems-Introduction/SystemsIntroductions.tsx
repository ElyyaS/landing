import { portalSystems } from "@/data/systems";
import { SystemIntroductionCard } from "./SystemIntroductionCard";

export function SystemsIntroductions() {
  return (
    <section
      id="systems-introduction"
      dir="rtl"
      aria-labelledby="systems-introduction-heading"
      className="w-full min-w-0 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full min-w-0">
        <div className="mb-8 text-center sm:mb-12">
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold text-emerald-600 sm:text-sm">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            خدمات مجموعه بعثت
          </span>

          <h2
            id="systems-introduction-heading"
            className="text-xl leading-9 font-extrabold text-foreground sm:text-2xl lg:text-3xl"
          >
            آشنایی با سامانه‌های مجموعه
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            در این بخش می‌توانید با سامانه‌های مجموعه بعثت و امکانات هرکدام آشنا
            شوید.
          </p>
        </div>
        <div className="flex w-full min-w-0 flex-col gap-5 sm:gap-7 lg:gap-9">
          {portalSystems.map((system, index) => (
            <SystemIntroductionCard
              key={system.id}
              system={system}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
