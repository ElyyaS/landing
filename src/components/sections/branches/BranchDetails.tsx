"use client";

import {
  MapPin,
  Navigation,
  PhoneCall,
  X,
} from "lucide-react";
import type { Branch } from "./types";

type BranchDetailsProps = {
  branch: Branch;
  onBack: () => void;
};

export function BranchDetails({ branch, onBack }: BranchDetailsProps) {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${branch.lat},${branch.lng}`;

  return (
    <section
      dir="rtl"
      className="[--accent:var(--brand)] flex min-h-[600px] w-full min-w-0 flex-col bg-[var(--background)] text-[#203b3b] dark:text-foreground max-[640px]:min-h-0 min-[1024px]:h-full min-[1024px]:min-h-0"
      aria-label={`معرفی ${branch.name}`}
    >
      <header className="flex shrink-0 items-center justify-between border-b border-t-0 border-[#edf2f1] bg-[var(--background)] px-8 py-[18px] dark:border-border max-[640px]:px-3 max-[640px]:py-2">
        <span className="inline-flex items-center gap-2 text-sm font-bold text-[#55716b] dark:text-foreground max-[640px]:text-[13px]">
          <span className="size-1.5 rounded-full bg-[var(--accent)]" /> مجموعه‌های بعثت
        </span>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex size-[32px] shrink-0 items-center justify-center rounded-full border border-[#e5eeec] bg-white text-[#657d78] transition-colors duration-200 hover:bg-[#eaf7f7] hover:text-[#007c89] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] dark:border-border dark:bg-surface-hover dark:text-muted dark:hover:bg-brand-soft dark:hover:text-brand sm:size-[38px]"
          aria-label="بستن معرفی شعبه و بازگشت به نقشه"
        >
          <X className="size-[14px] sm:size-4" size={16} aria-hidden="true" />
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-8 pb-7 max-[640px]:px-3 max-[640px]:pb-2">
        <div className="relative isolate py-9 pb-7 max-[640px]:pt-3 max-[640px]:pb-2">
          <span className="text-[9px] font-semibold text-[var(--accent)] sm:text-[11px]">آشنایی با شعبه</span>

          <h2 className="relative my-1 mb-1.5 text-[clamp(20px,6vw,28px)] font-extrabold leading-[1.35] tracking-[-0.7px] sm:my-[9px] sm:mb-[13px] sm:text-[clamp(28px,3vw,44px)] sm:leading-[1.6] sm:tracking-[-1.5px]">
            {branch.name}
          </h2>

          <p className="relative m-0 max-w-[390px] text-[10px] leading-[1.65] text-[#71847f] dark:text-muted sm:text-[14px] sm:leading-[2.05]">
            اطلاعات تماس، آدرس و مسیر دسترسی این شعبه را در یک نگاه ببینید.
          </p>
        </div>

        <div className="grid gap-2 border-y border-[#e8efed] py-2.5 dark:border-border sm:gap-3.5 sm:py-5">
          <div className="flex min-w-0 items-start gap-2 sm:gap-3">
            <PhoneCall className="mt-0.5 size-[15px] shrink-0 text-[var(--accent)] sm:size-[18px]" size={18} aria-hidden="true" />
            <span className="flex min-w-0 flex-col gap-0.5 text-[9px] text-[#82918d] dark:text-muted sm:gap-1.5 sm:text-[11px]">
              شماره تماس
              {branch.phone ? (
                <strong dir="ltr" className="text-[11px] font-semibold leading-[1.55] text-[#35554f] dark:text-foreground sm:text-[14px] sm:leading-[1.9]">
                  <a className="text-inherit no-underline hover:text-[var(--accent)] hover:underline" href={`tel:${branch.phone}`}>{branch.phone}</a>
                </strong>
              ) : (
                <strong className="text-[11px] font-semibold leading-[1.55] text-[#35554f] dark:text-foreground sm:text-[14px] sm:leading-[1.9]">ثبت نشده</strong>
              )}
            </span>
          </div>

          <div className="flex min-w-0 items-start gap-2 sm:gap-3">
            <MapPin className="mt-0.5 size-[15px] shrink-0 text-[var(--accent)] sm:size-[18px]" size={18} aria-hidden="true" />
            <span className="flex min-w-0 flex-col gap-0.5 text-[9px] text-[#82918d] dark:text-muted sm:gap-1.5 sm:text-[11px]">
              آدرس شعبه
              <strong className="text-[11px] font-semibold leading-[1.55] text-[#35554f] dark:text-foreground sm:text-[14px] sm:leading-[2]">{branch.address ?? "آدرس ثبت نشده"}</strong>
            </span>
          </div>
        </div>

      </div>

      <footer className="shrink-0 border-t border-[#e8efed] bg-[var(--background)] px-8 pt-[18px] pb-[15px] dark:border-border max-[640px]:px-3 max-[640px]:pt-2 max-[640px]:pb-2">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[42px] items-center gap-2 rounded-xl border border-brand/40 bg-brand px-3 py-2 text-[10px] font-semibold text-background no-underline shadow-[0_10px_24px_color-mix(in_srgb,var(--brand)_24%,transparent)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_15px_30px_color-mix(in_srgb,var(--brand)_32%,transparent)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:min-h-[54px] sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-[12px]"
        >
          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-background/15 transition-transform duration-300 group-hover:scale-105 sm:size-8 sm:rounded-xl">
            <Navigation className="size-[15px] sm:size-[17px]" size={17} aria-hidden="true" />
          </span>
          <span className="flex-1 text-right">مسیریابی به این شعبه</span>
        </a>

      </footer>
    </section>
  );
}
