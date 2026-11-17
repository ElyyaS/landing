import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpLeft,
  ExternalLink,
  LayoutGrid,
  MapPin,
  PhoneCall,
} from "lucide-react";
import { portalSystems } from "@/data/systems";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

const footerLinks = [
  { label: "سامانه‌ها", href: "#systems" },
  { label: "معرفی سامانه‌ها", href: "#systems-introduction" },
  { label: "شعب مجموعه", href: "#about-us" },
  { label: "تماس با ما", href: "#contact-us" },
  { label: "همکاری با ما", href: "#cooperation" },
];

const verifiedSystems = portalSystems
  .filter(
    (system) =>
      typeof system.href === "string" && !system.href.includes("google.com"),
  )
  .map((system) => ({ ...system, href: system.href as string }));

export function Footer() {
  return (
    <footer
      dir="rtl"
      className="relative overflow-hidden border-t border-white/10 bg-[#0b2028] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-[12%] size-72 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1180px] px-4 pb-6 pt-14 sm:px-6 lg:px-10 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(150px,0.7fr)_minmax(0,1fr)] lg:gap-16">
          <div className="max-w-[390px]">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 text-white no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
              aria-label={`${SITE_NAME}، صفحه اصلی`}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/10 p-1.5 transition-colors duration-200 group-hover:bg-white/15">
                <Image
                  src="/logo/LOGO-BESAT.svg"
                  alt="لوگوی مجموعه بعثت"
                  width={52}
                  height={52}
                  className="size-full object-contain"
                />
              </span>
              <span>
                <strong className="block text-sm font-extrabold tracking-tight">
                  {SITE_NAME}
                </strong>
                <span className="mt-1 block text-[10px] text-white/55">
                  درگاه یکپارچه سامانه‌ها
                </span>
              </span>
            </Link>

            <p className="mt-6 text-xs leading-8 text-white/60">
              {SITE_DESCRIPTION}
            </p>

            <a
              href="#contact-us"
              className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <MapPin size={15} aria-hidden="true" />
              مشاهده اطلاعات تماس و شعب
              <ArrowUpLeft size={15} aria-hidden="true" />
            </a>
          </div>

          <div>
            <h2 className="flex items-center gap-2 text-xs font-bold text-white">
              <LayoutGrid size={15} className="text-brand" aria-hidden="true" />
              دسترسی سریع
            </h2>
            <nav className="mt-5 flex flex-col items-start gap-3" aria-label="دسترسی سریع فوتر">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[11px] text-white/55 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-bold text-white">سامانه‌های اصلی</h2>
            <nav className="mt-5 grid gap-3" aria-label="سامانه‌های اصلی">
              {verifiedSystems.map((system) => {
                const Icon = system.icon;

                return (
                  <a
                    key={system.id}
                    href={system.href}
                    target={system.href.startsWith("http") ? "_blank" : undefined}
                    rel={system.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group inline-flex min-w-0 items-center gap-2 text-[11px] text-white/55 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                  >
                    <Icon className="shrink-0 text-brand/80" size={15} aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate">{system.title}</span>
                    <ExternalLink className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" size={13} aria-hidden="true" />
                  </a>
                );
              })}
            </nav>

            <a
              href="#contact-us"
              className="mt-5 inline-flex items-center gap-2 text-[10px] text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <PhoneCall size={14} aria-hidden="true" />
              شماره تماس هر شعبه
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-5 text-[10px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {SITE_NAME}. همه حقوق محفوظ است.
          </span>
          <span className="inline-flex items-center gap-2">
            طراحی و توسعه برای تجربه‌ای ساده‌تر
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
          </span>
        </div>
      </div>
    </footer>
  );
}
