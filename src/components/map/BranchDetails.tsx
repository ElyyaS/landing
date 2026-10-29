"use client";

import { ArrowRight, ExternalLink, MapPin } from "lucide-react";

import type { Branch } from "./types";
import { googleMapsUrl } from "./data";

type BranchDetailsProps = {
  branch: Branch;
  onBack: () => void;
};

export function BranchDetails({ branch, onBack }: BranchDetailsProps) {
  return (
    <div
      dir="rtl"
      className="
        flex h-full min-h-[400px] w-full flex-col
        rounded-2xl border border-emerald-400/15
        bg-[#07131b] p-6 text-slate-100
        sm:p-8
      "
    >
      <button
        type="button"
        onClick={onBack}
        className="
          mb-10 inline-flex w-fit items-center gap-2
          rounded-xl border border-white/10
          px-4 py-2 text-sm text-slate-300
          transition-colors
          hover:border-emerald-400/30
          hover:text-emerald-300
        "
      >
        <ArrowRight size={17} />
        بازگشت به لینک‌ها
      </button>

      <div className="flex flex-col gap-6">
        <div
          className="
            flex h-16 w-16 items-center justify-center
            rounded-2xl border border-emerald-400/20
            bg-emerald-400/10
            shadow-[0_0_35px_rgba(46,230,197,0.12)]
          "
        >
          <MapPin size={30} className="text-emerald-300" strokeWidth={1.7} />
        </div>

        <div>
          <p className="mb-2 text-sm text-emerald-300">معرفی شعبه</p>

          <h2 className="text-2xl font-bold leading-relaxed sm:text-3xl">
            {branch.name}
          </h2>

          {branch.number != null && (
            <p className="mt-3 text-sm text-slate-400">
              شعبه شماره {branch.number.toLocaleString("fa-IR")}
            </p>
          )}
        </div>

        <div className="h-px w-full bg-white/10" />

        <p className="leading-8 text-slate-300">
          اطلاعات و مشخصات این شعبه را می‌توانید در این بخش مشاهده کنید. برای
          دریافت مسیر دسترسی، از دکمه مسیریابی استفاده کنید.
        </p>

        <a
          href={googleMapsUrl(branch)}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex w-fit items-center gap-3
            rounded-xl bg-emerald-400
            px-5 py-3 font-medium text-[#041712]
            transition-colors hover:bg-emerald-300
          "
        >
          <MapPin size={18} />
          مسیریابی شعبه
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
}
