"use client";

import {
  ArrowUpLeft,
  ChevronLeft,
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
      className="[--accent:#009cad] flex min-h-[600px] w-full min-w-0 flex-col bg-white text-[#203b3b] dark:bg-surface dark:text-foreground min-[1024px]:h-full min-[1024px]:min-h-0"
      aria-label={`معرفی ${branch.name}`}
    >
      <header className="flex shrink-0 items-center justify-between border-b border-[#edf2f1] px-8 py-[22px] dark:border-border max-[640px]:px-[22px] max-[640px]:py-[18px]">
        <span className="inline-flex items-center gap-[9px] text-[11px] text-[#6a807d] dark:text-muted">
          <span /> مجموعه‌های بعثت
        </span>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex size-[38px] shrink-0 items-center justify-center rounded-full border border-[#e5eeec] bg-white text-[#657d78] transition-colors duration-200 hover:bg-[#eaf7f7] hover:text-[#007c89] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] dark:border-border dark:bg-surface-hover dark:text-muted dark:hover:bg-brand-soft dark:hover:text-brand"
          aria-label="بستن معرفی شعبه و بازگشت به نقشه"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-8 pb-7 max-[640px]:px-[22px]">
        <div className="relative isolate py-9 pb-7 max-[640px]:pt-7">
          <span className="text-[11px] font-semibold text-[var(--accent)]">آشنایی با شعبه</span>

          <h2 className="relative my-[9px] mb-[13px] text-[clamp(28px,3vw,44px)] font-extrabold leading-[1.6] tracking-[-1.5px]">
            {branch.name}
          </h2>

          <p className="relative m-0 max-w-[390px] text-[14px] leading-[2.05] text-[#71847f] dark:text-muted">
            اطلاعات تماس، آدرس و مسیر دسترسی این شعبه را در یک نگاه ببینید.
          </p>
        </div>

        <div className="grid gap-3.5 border-y border-[#e8efed] py-5 dark:border-border">
          <div className="flex min-w-0 items-start gap-3">
            <PhoneCall className="shrink-0 text-[var(--accent)]" size={18} aria-hidden="true" />
            <span className="flex min-w-0 flex-col gap-1.5 text-[11px] text-[#82918d] dark:text-muted">
              شماره تماس
              {branch.phone ? (
                <strong dir="ltr" className="text-[14px] font-semibold leading-[1.9] text-[#35554f] dark:text-foreground">
                  <a className="text-inherit no-underline hover:text-[var(--accent)] hover:underline" href={`tel:${branch.phone}`}>{branch.phone}</a>
                </strong>
              ) : (
                <strong className="text-[14px] font-semibold leading-[1.9] text-[#35554f] dark:text-foreground">ثبت نشده</strong>
              )}
            </span>
          </div>

          <div className="flex min-w-0 items-start gap-3">
            <MapPin className="shrink-0 text-[var(--accent)]" size={18} aria-hidden="true" />
            <span className="flex min-w-0 flex-col gap-1.5 text-[11px] text-[#82918d] dark:text-muted">
              آدرس شعبه
              <strong className="text-[14px] font-semibold leading-[2] text-[#35554f] dark:text-foreground">{branch.address ?? "آدرس ثبت نشده"}</strong>
            </span>
          </div>
        </div>

      </div>

      <footer className="shrink-0 border-t border-[#e8efed] bg-white px-8 pt-[18px] pb-[15px] dark:border-border dark:bg-surface max-[640px]:px-[22px]">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[54px] items-center gap-3 rounded-2xl border border-[#00a9b5]/30 bg-[#008f9d] px-4 py-3 text-[12px] font-semibold text-white no-underline shadow-[0_10px_24px_rgba(0,143,157,0.18)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#007c89] hover:shadow-[0_15px_30px_rgba(0,143,157,0.24)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-white/15 transition-transform duration-300 group-hover:scale-105">
            <Navigation size={17} aria-hidden="true" />
          </span>
          <span className="flex-1 text-right">مسیریابی به این شعبه</span>
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-white/10 transition-transform duration-300 group-hover:-translate-x-0.5">
            <ArrowUpLeft size={18} aria-hidden="true" />
          </span>
        </a>

        <button type="button" onClick={onBack} className="mt-1 flex min-h-9 w-full items-center justify-center gap-1 border-0 bg-transparent text-[10px] text-[#7c9189] transition-colors hover:text-[#007c89] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] dark:text-muted dark:hover:text-brand">
          مشاهدهٔ شعب دیگر <ChevronLeft size={15} aria-hidden="true" />
        </button>
      </footer>
    </section>
  );
}
