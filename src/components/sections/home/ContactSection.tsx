"use client";

import {
  AtSign,
  ArrowUpLeft,
  ExternalLink,
  Globe2,
  MapPin,
  Navigation,
  PhoneCall,
  Send,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { DEFAULT_BRANCHES, googleMapsUrl } from "@/components/sections/branches/data";
import type { LucideIcon } from "lucide-react";

type ContactCard = {
  label: string;
  value: string;
  detail: string;
  href: string;
  icon: LucideIcon;
  dir?: "ltr" | "rtl";
};

const centralContacts: ContactCard[] = [
  {
    label: "پاسخ‌گویی مرکزی",
    value: "۰۵۱ ۳۸۶۸ ۱۹۹۹",
    detail: "داخلی ۴۰۰",
    href: "tel:05138681999",
    icon: PhoneCall,
    dir: "ltr",
  },
  {
    label: "نشانی مرکزی",
    value: "مشهد، بلوار معلم",
    detail: "معلم ۶۹، مجتمع آموزشی بعثت",
    href: "#contact-branches",
    icon: MapPin,
  },
  {
    label: "وب‌سایت رسمی",
    value: "besat-r.com",
    detail: "ورود به سایت اصلی مجموعه",
    href: "https://besat-r.com",
    icon: Globe2,
    dir: "ltr",
  },
  {
    label: "کانال رسمی تلگرام",
    value: "@besatschool",
    detail: "روابط عمومی مدارس بعثت",
    href: "https://t.me/besatschool",
    icon: Send,
    dir: "ltr",
  },
  {
    label: "ارتباط با روابط عمومی",
    value: "@prbesat",
    detail: "شناسه ادمین کانال رسمی",
    href: "https://t.me/prbesat",
    icon: UserRound,
    dir: "ltr",
  },
];

const branchCountLabel = new Intl.NumberFormat("fa-IR").format(
  DEFAULT_BRANCHES.length,
);

function isExternalLink(href: string) {
  return href.startsWith("http");
}

export function ContactSection() {
  const [selectedBranchId, setSelectedBranchId] = useState(
    DEFAULT_BRANCHES[0]?.id ?? "",
  );
  const selectedBranch = DEFAULT_BRANCHES.find(
    (branch) => branch.id === selectedBranchId,
  ) ?? DEFAULT_BRANCHES[0];

  return (
    <section
      id="contact-us"
      data-scroll-section
      dir="rtl"
      aria-labelledby="contact-heading"
      className="box-border grid min-h-svh w-full place-items-center border-t border-border/70 bg-background px-4 py-16 scroll-mt-0 sm:px-6 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1180px] gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start lg:gap-16">
        <div className="max-w-[430px]">
          <div className="inline-flex text-brand" aria-hidden="true">
            <PhoneCall className="size-16" strokeWidth={1.5} />
          </div>

          <h2
            id="contact-heading"
            className="mt-4 max-w-[390px] text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.45] tracking-[-1.4px] text-foreground"
          >
            تماس با ما
          </h2>

          <p className="mt-5 max-w-[390px] text-base leading-[2.15] text-muted">
            برای ارتباط با مرکز، روابط عمومی یا نزدیک‌ترین شعبه، مسیر مناسب
            خودتان را انتخاب کنید. همه راه‌های ارتباطی در یک نگاه پیش روی شماست.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-stretch">
          <div className="relative overflow-hidden rounded-[28px] border border-brand/20 bg-surface p-5 shadow-[0_22px_60px_var(--shadow-color)] sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 size-44 rounded-full border border-brand/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-5 -top-5 size-24 rounded-full border border-dashed border-brand/20"
            />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-brand">
                  BESAT / CONTACT
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-foreground sm:text-2xl">
                  راه‌های ارتباطی اصلی
                </h3>
              </div>
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border bg-background text-brand">
                <AtSign size={23} aria-hidden="true" />
              </span>
            </div>

            <div className="relative mt-6 grid gap-3 sm:grid-cols-2">
              {centralContacts.map((contact) => {
                const Icon = contact.icon;
                const external = isExternalLink(contact.href);

                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group min-w-0 rounded-2xl border border-border bg-background/65 p-3.5 no-underline transition-all duration-300 hover:-translate-y-1 hover:border-brand/35 hover:bg-brand-soft/35 hover:shadow-[0_12px_28px_var(--shadow-color)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <ExternalLink
                        size={13}
                        className="text-muted opacity-50 transition-all group-hover:-translate-x-0.5 group-hover:text-brand group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-3 block text-[10px] font-semibold text-muted">
                      {contact.label}
                    </span>
                    <strong
                      dir={contact.dir}
                      className="mt-1 block truncate text-[13px] font-extrabold text-foreground"
                    >
                      {contact.value}
                    </strong>
                    <span className="mt-1 block truncate text-[10px] text-muted">
                      {contact.detail}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="relative mt-5 flex items-center gap-3 rounded-2xl border border-dashed border-brand/25 bg-brand-soft/35 px-3.5 py-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                <Navigation size={16} aria-hidden="true" />
              </span>
              <p className="text-[10px] leading-6 text-muted">
                برای دیدن جزئیات و مسیر هر شعبه، از پنل روبه‌رو یک شعبه را
                انتخاب کنید.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type BranchDetailProps = {
  icon: LucideIcon;
  label: string;
  value?: string;
  href?: string;
  dir?: "ltr" | "rtl";
};

function BranchDetail({ icon: Icon, label, value, href, dir }: BranchDetailProps) {
  const content = (
    <>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-brand shadow-sm">
        <Icon size={17} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] text-muted">{label}</span>
        <strong
          dir={dir}
          className="mt-1 block text-xs font-bold leading-6 text-foreground"
        >
          {value ?? "اطلاعات ثبت نشده"}
        </strong>
      </span>
    </>
  );

  if (!href) {
    return (
      <div className="flex min-w-0 items-start gap-3 rounded-xl border border-brand/10 bg-surface/55 p-3">
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      className="flex min-w-0 items-start gap-3 rounded-xl border border-brand/10 bg-surface/55 p-3 no-underline transition-colors hover:border-brand/30 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      {content}
    </a>
  );
}
