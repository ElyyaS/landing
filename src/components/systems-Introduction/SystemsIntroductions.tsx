import { Info, Sparkles } from "lucide-react";
import { portalSystems } from "@/data/systems";
import { SystemIntroductionCard } from "./SystemIntroductionCard";

export function SystemsIntroduction() {
  return (
    <section
      id="systems-introduction"
      aria-labelledby="systems-introduction-heading"
      className="w-full min-w-0 scroll-mt-8 border-t border-border/70 pt-10 sm:pt-14 lg:pt-16"
    >
      <div className="relative mb-7 overflow-hidden rounded-[28px] border border-border/70 bg-gradient-to-br from-white via-white to-brand-soft/60 p-5 shadow-[0_8px_32px_rgba(27,45,56,0.035)] sm:mb-9 sm:rounded-[32px] sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-12 -top-20 size-64 rounded-full bg-brand/10 blur-3xl"
        />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/80 px-3 py-1.5 text-xs font-semibold text-brand shadow-sm">
              <Sparkles size={14} aria-hidden="true" />
              راهنمای خدمات مجموعه
            </div>

            <h2
              id="systems-introduction-heading"
              className="text-2xl leading-relaxed font-black tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              با سامانه‌های بعثت
              <span className="mt-1 block text-brand">بیشتر آشنا شوید</span>
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-8 text-muted sm:text-[15px]">
              اطلاعات و کاربرد هر سامانه را بررسی کنید و متناسب با نیازتان به
              بخش موردنظر دسترسی پیدا کنید.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 self-start rounded-2xl border border-border/70 bg-white/75 px-4 py-3 sm:self-auto">
            <div className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
              <Info size={20} aria-hidden="true" />
            </div>

            <div>
              <span className="block text-xl font-black tabular-nums text-foreground">
                {String(portalSystems.length).padStart(2, "0")}
              </span>
              <span className="text-xs text-muted">سامانه قابل معرفی</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:gap-5 2xl:gap-6">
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
