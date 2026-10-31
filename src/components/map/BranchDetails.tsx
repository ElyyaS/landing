import { ArrowRight, ExternalLink, MapPin } from "lucide-react";

import type { Branch } from "./types";
import { googleMapsUrl } from "./data";
import { Header } from "../Header";

type BranchDetailsProps = {
  branch: Branch;
  onBack: () => void;
};

export function BranchDetails({ branch, onBack }: BranchDetailsProps) {
  return (
    <section
      dir="rtl"
      className="m-auto flex w-full max-w-[690px] flex-col"
      aria-label={`اطلاعات ${branch.name}`}
    >
      <button
        type="button"
        onClick={onBack}
        className="
          mb-6 inline-flex w-fit items-center gap-2
          rounded-lg px-3 py-2
          text-sm text-slate-500
          transition-colors
          hover:bg-slate-100 hover:text-slate-800
        "
      >
        <ArrowRight size={17} />
        بازگشت به لینک‌ها
      </button>

      <div
        className="
          flex flex-col gap-6
          rounded-2xl border border-slate-200
          bg-white p-5 shadow-sm
          sm:p-7
        "
      >
        <div className="flex items-center gap-4">
          <div
            className="
              flex size-14 shrink-0 items-center justify-center
              rounded-xl bg-emerald-50
              text-emerald-600
            "
          >
            <MapPin size={27} strokeWidth={1.7} />
          </div>

          <div className="min-w-0">
            <p className="mb-1 text-sm text-emerald-600">معرفی شعبه</p>

            <h2 className="text-xl font-bold leading-relaxed text-slate-800 sm:text-2xl">
              {branch.name}
            </h2>

            {branch.number != null && (
              <p className="mt-1 text-sm text-slate-500">
                شعبه شماره {branch.number.toLocaleString("fa-IR")}
              </p>
            )}
          </div>
        </div>

        <div className="h-px w-full bg-slate-100" />

        <p className="text-sm leading-8 text-slate-600 sm:text-base">
          اطلاعات و مشخصات این شعبه را می‌توانید در این بخش مشاهده کنید. برای
          دریافت مسیر دسترسی، از دکمه مسیریابی استفاده کنید.
        </p>

        <a
          href={googleMapsUrl(branch)}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex w-fit items-center justify-center gap-2.5
            rounded-xl bg-emerald-600
            px-5 py-3
            text-sm font-medium text-white
            transition-colors
            hover:bg-emerald-700
          "
        >
          <MapPin size={18} />
          مسیریابی شعبه
          <ExternalLink size={15} />
        </a>
      </div>
    </section>
  );
}
