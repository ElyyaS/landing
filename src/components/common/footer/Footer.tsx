import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpLeft,
  ExternalLink,
  Globe2,
  Handshake,
  Instagram,
  LayoutGrid,
  MapPin,
  MessageCircle,
  MessagesSquare,
  PhoneCall,
  Send,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { portalSystems } from "@/data/systems";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

const footerLinks = [
  { label: "سامانه‌ها", href: "#systems" },
  { label: "معرفی سامانه‌ها", href: "#systems-introduction" },
  { label: "شعب مجموعه", href: "#about-us" },
  { label: "تماس با ما", href: "#contact-us" },
  { label: "همکاری با ما", href: "#cooperation" },
];

type FooterContact = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  accent: string;
  dir?: "ltr" | "rtl";
};

const communicationLinks: FooterContact[] = [
  {
    label: "تماس مرکزی",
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
    icon: Send,
    accent: "#49b9ee",
    dir: "ltr",
  },
  {
    label: "پشتیبانی",
    value: "@besatcomputer_edu",
    href: "https://t.me/besatcomputer_edu",
    icon: MessagesSquare,
    accent: "#ffc857",
    dir: "ltr",
  },
  {
    label: "اینستاگرام",
    value: "@besatcomputer",
    href: "https://instagram.com/besatcomputer",
    icon: Instagram,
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
    href: "#contact-branches",
    icon: MapPin,
    accent: "#66d7d1",
  },
];

const verifiedSystems = portalSystems
  .filter(
    (system) =>
      typeof system.href === "string" && !system.href.includes("google.com"),
  )
  .map((system) => ({ ...system, href: system.href as string }));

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

      <div className="relative mx-auto w-full max-w-[1220px] px-4 pb-5 pt-9 sm:px-6 sm:pb-6 sm:pt-12 lg:px-10 lg:pt-14">
        <div className="flex flex-col gap-7 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-10">
          <div className="max-w-[560px]">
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
                <span className="mt-1 block text-[10px] text-white/50 sm:text-[11px]">
                  درگاه یکپارچه سامانه‌ها
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-[500px] text-[11px] leading-7 text-white/55 sm:text-xs sm:leading-8">
              {SITE_DESCRIPTION}
            </p>
          </div>

          <a
            href="#contact-us"
            className="group inline-flex min-h-11 w-fit items-center gap-2 rounded-2xl border border-brand/35 bg-brand/[0.12] px-4 py-2.5 text-[11px] font-bold text-brand no-underline shadow-[0_12px_28px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/60 hover:bg-brand/[0.2] hover:shadow-[0_16px_34px_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>با ما در ارتباط باشید</span>
            <ArrowUpLeft
              className="transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
              size={15}
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(210px,0.45fr)] lg:items-start lg:gap-10">
          <section aria-labelledby="footer-contact-heading" className="min-w-0">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="mb-2 inline-flex items-center gap-2 text-[9px] font-bold tracking-[0.2em] text-brand/75">
                  <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                  BESAT / CONNECT
                </span>
                <h2 id="footer-contact-heading" className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  راه‌های ارتباطی
                </h2>
              </div>
              <span className="hidden text-[10px] text-white/35 sm:block">
                همیشه نزدیک شما
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {communicationLinks.map((contact) => {
                const Icon = contact.icon;
                const external = isExternalLink(contact.href);

                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group relative flex min-w-0 items-center gap-2.5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-3 no-underline shadow-[0_10px_24px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.08] hover:shadow-[0_16px_30px_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus max-[420px]:p-2.5"
                  >
                    <span
                      className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 transition-transform duration-300 group-hover:scale-105"
                      style={{
                        color: contact.accent,
                        backgroundColor: `${contact.accent}18`,
                      }}
                    >
                      <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[9px] font-medium text-white/45">
                        {contact.label}
                      </span>
                      <strong
                        dir={contact.dir}
                        className="mt-1 block truncate text-[10px] font-bold text-white/85 sm:text-[11px]"
                      >
                        {contact.value}
                      </strong>
                    </span>
                    <ArrowUpLeft
                      className="shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                      size={14}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </section>

          <nav
            aria-label="دسترسی سریع فوتر"
            className="rounded-[24px] border border-white/10 bg-white/[0.035] p-4 sm:p-5"
          >
            <h2 className="flex items-center gap-2 text-xs font-bold text-white">
              <LayoutGrid size={15} className="text-brand" aria-hidden="true" />
              دسترسی سریع
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[10px] text-white/50 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:text-[11px]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold text-white/55">
                <Handshake size={14} className="text-brand" aria-hidden="true" />
                سامانه‌های اصلی
              </span>
              <nav className="flex min-w-0 flex-wrap gap-x-4 gap-y-2" aria-label="سامانه‌های اصلی">
                {verifiedSystems.map((system) => {
                  const Icon = system.icon;

                  return (
                    <a
                      key={system.id}
                      href={system.href}
                      target={system.href.startsWith("http") ? "_blank" : undefined}
                      rel={system.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group inline-flex min-w-0 items-center gap-1.5 text-[10px] text-white/42 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                    >
                      <Icon className="shrink-0 text-brand/75" size={13} aria-hidden="true" />
                      <span className="max-w-28 truncate">{system.title}</span>
                      <ExternalLink className="opacity-0 transition-opacity group-hover:opacity-100" size={11} aria-hidden="true" />
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-2 text-[10px] text-white/35 sm:flex-row sm:items-center sm:gap-4 lg:text-left">
              <span>© {SITE_NAME}. همه حقوق محفوظ است.</span>
              <span className="inline-flex items-center gap-2">
                طراحی برای تجربه‌ای ساده‌تر
                <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
