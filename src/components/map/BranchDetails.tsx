import { ArrowRight, ExternalLink, MapPin } from "lucide-react";

import type { Branch } from "./types";
import { googleMapsUrl } from "./data";

type BranchDetailsProps = {
  branch: Branch;
  onBack: () => void;
};

export function BranchDetails({ branch, onBack }: BranchDetailsProps) {
  return (
    <section
      dir="rtl"
      className="relative flex min-h-svh w-full min-w-0 flex-col overflow-hidden bg-slate-50/50 p-3 sm:min-h-[500px] sm:p-6 lg:p-8"
      aria-label={`اطلاعات ${branch.name}`}
    >
      <button
        type="button"
        onClick={onBack}
        className="
          absolute left-3 top-3 z-10
          inline-flex min-h-10 items-center justify-center gap-2
          rounded-xl border border-slate-200/80
          bg-white/90 px-3.5 py-2
          text-xs font-medium text-slate-500
          shadow-sm backdrop-blur-md
          transition-colors
          hover:bg-slate-100 hover:text-slate-800
          active:scale-[0.98]
          sm:left-6 sm:top-6 sm:min-h-11 sm:px-4 sm:text-sm
          lg:left-8 lg:top-8
        "
      >
        <ArrowRight size={16} />
        بازگشت
      </button>

      <div
        className="
          flex min-h-0 w-full flex-1 flex-col
          overflow-y-auto overscroll-contain
          rounded-2xl border border-slate-200/80
          bg-white p-4 shadow-sm
          sm:rounded-3xl sm:p-7
          lg:p-8
        "
      >
        <div className="flex items-start gap-3 sm:gap-4">
          <div
            className="
              flex size-12 shrink-0 items-center justify-center
              rounded-xl bg-emerald-50
              text-emerald-600
              sm:size-14 sm:rounded-2xl
            "
          >
            <MapPin size={24} strokeWidth={1.7} />
          </div>

          <div className="min-w-0 flex-1 pt-0.5">
            <p className="mb-1 text-xs font-medium text-emerald-600 sm:text-sm">
              معرفی شعبه
            </p>

            <h2
              className="
                break-words text-base leading-7 font-bold text-slate-800
                sm:text-xl sm:leading-9
                lg:text-2xl
              "
            >
              {branch.name}
            </h2>

            {branch.number != null && (
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                شعبه شماره {branch.number.toLocaleString("fa-IR")}
              </p>
            )}
          </div>
        </div>

        <div className="my-5 h-px w-full shrink-0 bg-slate-100 sm:my-7" />

        <p className="text-justify text-xs leading-7 text-slate-600 sm:text-sm sm:leading-8 lg:text-base">
          اطلاعات و مشخصات این شعبه را می‌توانید در این بخش مشاهده کنید. برای
          دریافت مسیر دسترسی، از دکمه مسیریابی استفاده کنید.
        </p>

        <div className="mt-auto pt-6 sm:pt-8">
          <a
            href={googleMapsUrl(branch)}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex min-h-12 w-full items-center justify-center gap-2.5
              rounded-xl bg-emerald-600
              px-4 py-3
              text-sm font-semibold text-white
              shadow-sm shadow-emerald-600/15
              transition-all duration-200
              hover:bg-emerald-700 hover:shadow-md
              active:scale-[0.99]
              sm:w-fit sm:min-w-48 sm:px-6
            "
          >
            <MapPin size={18} />
            مسیریابی شعبه
            <ExternalLink size={15} className="opacity-80" />
          </a>
        </div>
      </div>
    </section>
  );
}
