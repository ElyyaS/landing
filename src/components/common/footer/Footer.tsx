import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowUpLeft,
  BookOpenCheck,
  ExternalLink,
  Globe2,
  Handshake,
  Info,
  Headset,
  LayoutGrid,
  MapPin,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  BaleIcon,
  EitaaIcon,
  InstagramIcon,
  TelegramIcon,
} from "@/components/common/icons/BrandIcons";
import { portalSystems } from "@/data/systems";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

const footerLinks = [
  { label: "سامانه‌ها", href: "#systems", icon: LayoutGrid, accent: "#4cebb4" },
  {
    label: "معرفی سامانه‌ها",
    href: "#systems-introduction",
    icon: BookOpenCheck,
    accent: "#8bb4ff",
  },
  { label: "درباره ما", href: "#about-us", icon: Info, accent: "#66d7d1" },
  { label: "تماس با ما", href: "#contact-us", icon: MessageCircle, accent: "#f29dba" },
  { label: "همکاری با ما", href: "#cooperation", icon: Handshake, accent: "#ffc857" },
];

type FooterContact = {
  label: string;
  value: string;
  detail?: string;
  href: string;
  icon: LucideIcon;
  accent: string;
  dir?: "ltr" | "rtl";
};

const communicationLinks: FooterContact[] = [
  {
    label: "پاسخ‌گویی مرکزی",
    value: "۰۵۱ ۳۸۶۸ ۱۹۹۹",
    href: "tel:05138681999",
    icon: PhoneCall,
    accent: "#4cebb4",
    dir: "ltr",
  },
  {
    label: "کانال رسمی تلگرام",
    value: "@besatschool",
    href: "https://t.me/besatschool",
    icon: TelegramIcon,
    accent: "#49b9ee",
    dir: "ltr",
  },
  {
    label: "ایتا",
    value: "@besatcomputer",
    href: "https://eitaa.com/besatcomputer",
    icon: EitaaIcon,
    accent: "#ef6c35",
    dir: "ltr",
  },
  {
    label: "بله",
    value: "@besatcomputer",
    href: "https://ble.ir/besatcomputer",
    icon: BaleIcon,
    accent: "#e85d3f",
    dir: "ltr",
  },
  {
    label: "اینستاگرام",
    value: "@besatcomputer",
    href: "https://instagram.com/besatcomputer",
    icon: InstagramIcon,
    accent: "#f06a8c",
    dir: "ltr",
  },
  {
    label: "وب‌سایت رسمی",
    value: "www.besat-r.com",
    href: "https://besat-r.com",
    icon: Globe2,
    accent: "#b49aff",
    dir: "ltr",
  },
  {
    label: "نشانی مرکزی",
    value: "مشهد، بلوار معلم",
    detail: "معلم ۶۹، مجتمع آموزشی بعثت",
    href: "#about-us",
    icon: MapPin,
    accent: "#66d7d1",
  },
  {
    label: "ارتباط با پشتیبانی",
    value: "@besatcomputer_edu",
    detail: "+۹۸ ۹۹۳ ۲۳۱ ۱۳۹۰",
    href: "https://t.me/besatcomputer_edu",
    icon: Headset,
    accent: "#ffc857",
    dir: "ltr",
  },
];

const footerSystems = portalSystems.filter(
  (system) => system.status === "active" && Boolean(system.href),
);

function isExternalLink(href: string) {
  return href.startsWith("http");
}

export function Footer() {
  return (
    <footer
      dir="rtl"
      className="relative overflow-hidden border-t border-white/10 bg-[#071820] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-36 size-80 rounded-full bg-[#1a9e95]/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 left-[18%] size-96 rounded-full bg-[#3157a5]/14 blur-3xl"
      />

      <div className="relative mx-auto w-[var(--site-content-width)] max-w-full px-4 pb-6 pt-10 sm:px-6 sm:pb-7 sm:pt-14 lg:px-10 lg:pt-16">
        <div className="flex flex-col gap-7 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-10">
          <div className="min-w-0 max-w-[560px] flex-1">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 text-white no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
              aria-label={`${SITE_NAME}، صفحه اصلی`}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-[17px] border border-white/15 bg-white/[0.08] p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.14)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-brand/45 group-hover:bg-white/[0.13]">
                <Image
                  src="/logo/LOGO-BESAT.svg"
                  alt="لوگوی مجموعه بعثت"
                  width={52}
                  height={52}
                  className="size-full object-contain"
                />
              </span>
              <span>
                <strong className="block text-sm font-extrabold tracking-tight sm:text-base">
                  {SITE_NAME}
                </strong>
                <span className="mt-1 block text-xs text-white/50">
                  درگاه یکپارچه سامانه‌ها
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-[560px] text-sm leading-8 text-white/60">
              {SITE_DESCRIPTION}
            </p>
          </div>

          <a
            href="#contact-us"
            className="group relative inline-flex min-h-14 w-fit shrink-0 self-center items-center gap-2.5 overflow-hidden rounded-[18px] border border-[#4cebb4]/30 bg-white/[0.045] px-3 py-2.5 text-sm font-bold text-white no-underline backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#4cebb4]/60 hover:bg-white/[0.09] hover:shadow-[0_0_28px_-8px_rgba(76,235,180,0.85)] focus-visible:-translate-y-1 focus-visible:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus lg:self-auto"
          >
            <span className="relative grid size-8 shrink-0 place-items-center rounded-[11px] border border-[#4cebb4]/25 bg-[#4cebb4]/10 text-[#4cebb4] transition-transform duration-300 group-hover:scale-105">
              <MessageCircle size={16} aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap text-white">با ما در ارتباط باشید</span>
            <ArrowUpLeft
              className="text-white/60 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              size={15}
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-8">
          <section aria-labelledby="footer-contact-heading" className="min-w-0">
            <div className="flex justify-center">
              <h2 id="footer-contact-heading" className="text-center text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                راه‌های ارتباطی
              </h2>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5 max-[640px]:grid max-[640px]:grid-cols-4 max-[640px]:justify-items-center max-[640px]:gap-2.5" role="list">
              {communicationLinks.map((contact) => {
                const Icon = contact.icon;
                const external = isExternalLink(contact.href);

                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={`${contact.label}: ${contact.value}${contact.detail ? `، ${contact.detail}` : ""}`}
                    title={contact.label}
                    role="listitem"
                    className="footer-contact-link group relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-[18px] border bg-white/[0.045] text-[var(--footer-contact-accent)] no-underline backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.09] focus-visible:-translate-y-1 focus-visible:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus max-[640px]:size-12 max-[640px]:justify-self-center max-[640px]:rounded-[15px]"
                    style={
                      {
                        "--footer-contact-accent": contact.accent,
                      } as CSSProperties
                    }
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2 rounded-full bg-[var(--footer-contact-accent)] opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-45 group-focus-visible:opacity-45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1 rounded-[14px] bg-gradient-to-br from-white/[0.14] via-white/[0.03] to-transparent"
                    />
                    <Icon
                      className="relative transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110"
                      size={20}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </section>

          <nav
            aria-label="دسترسی سریع فوتر"
            className="w-full min-w-0 rounded-[24px] border border-white/10 bg-white/[0.035] p-5 sm:p-6 lg:p-7"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <LayoutGrid size={15} className="text-brand" aria-hidden="true" />
              دسترسی سریع
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-5">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group inline-flex min-w-0 items-center gap-2 text-sm text-white/60 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                  style={
                    {
                      "--footer-link-accent": link.accent,
                    } as CSSProperties
                  }
                >
                  <link.icon
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--footer-link-accent)] transition-transform duration-200 group-hover:scale-110"
                  />
                  <span className="min-w-0 truncate">{link.label}</span>
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <nav className="flex min-w-0 flex-wrap gap-x-4 gap-y-2" aria-label="سامانه‌های اصلی">
                {footerSystems.map((system) => {
                  const Icon = system.icon;
                  const href = system.href as string;
                  const external = isExternalLink(href);

                  return (
                    <a
                      key={system.id}
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group inline-flex min-w-0 items-center gap-1.5 text-sm text-white/50 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                    >
                      <Icon className="shrink-0 text-brand/75" size={13} aria-hidden="true" />
                      <span className="whitespace-nowrap">{system.title}</span>
                      <ExternalLink className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" size={13} aria-hidden="true" />
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-2 text-xs text-white/65 sm:flex-row sm:items-center sm:gap-4 lg:text-left">
              <span>© {SITE_NAME}. همه حقوق محفوظ است.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
