import { Globe2, MapPin, PhoneCall, UserRound } from "lucide-react";
import type { LucideIcon, LucideProps } from "lucide-react";
import type { CSSProperties } from "react";
import { forwardRef } from "react";
import { DEFAULT_BRANCHES } from "@/components/sections/branches/data";

const TelegramIcon: LucideIcon = forwardRef<SVGSVGElement, LucideProps>(
  ({ size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12 12 12 0 0 0-12-12zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  ),
);
TelegramIcon.displayName = "TelegramIcon";

const InstagramIcon: LucideIcon = forwardRef<SVGSVGElement, LucideProps>(
  ({ size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0063 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839M7.1703 21.7772c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7704 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" />
    </svg>
  ),
);
InstagramIcon.displayName = "InstagramIcon";

const EitaaIcon: LucideIcon = forwardRef<SVGSVGElement, LucideProps>(
  ({ size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M5.968 23.942a6.624 6.624 0 0 1-2.332-.83c-1.62-.929-2.829-2.593-3.217-4.426-.151-.717-.17-1.623-.15-7.207C.288 5.47.274 5.78.56 4.79c.142-.493.537-1.34.823-1.767C2.438 1.453 3.99.445 5.913.08c.384-.073.94-.08 6.056-.08 6.251 0 6.045-.009 7.066.314a6.807 6.807 0 0 1 4.314 4.184c.33.937.346 1.087.369 3.555l.02 2.23-.391.268c-.558.381-1.29 1.06-2.316 2.15-1.182 1.256-2.376 2.42-2.982 2.907-1.309 1.051-2.508 1.651-3.726 1.864-.634.11-1.682.067-2.302-.095-.553-.144-.517-.168-.726.464a6.355 6.355 0 0 0-.318 1.546l-.031.407-.146-.03c-1.215-.241-2.419-1.285-2.884-2.5a3.583 3.583 0 0 1-.26-1.219l-.016-.34-.309-.284c-.644-.59-1.063-1.312-1.195-2.061-.212-1.193.34-2.542 1.538-3.756 1.264-1.283 3.127-2.29 4.953-2.68.658-.14 1.818-.177 2.403-.075 1.138.198 2.067.773 2.645 1.639.182.271.195.31.177.555a.812.812 0 0 1-.183.493c-.465.651-1.848 1.348-3.336 1.68-2.625.585-4.294-.142-4.033-1.759.026-.163.04-.304.031-.313-.032-.032-.293.104-.575.3-.479.334-.903.984-1.05 1.607-.036.156-.05.406-.034.65.02.331.053.454.192.736.092.186.275.45.408.589l.24.251-.096.122a4.845 4.845 0 0 0-.677 1.217 3.635 3.635 0 0 0-.105 1.815c.103.461.421 1.095.739 1.468.242.285.797.764.886.764.024 0 .044-.048.044-.106.001-.23.184-.973.326-1.327.423-1.058 1.351-1.96 2.82-2.74.245-.13.952-.47 1.572-.757 1.36-.63 2.103-1.015 2.511-1.305 1.176-.833 1.903-2.065 2.14-3.625.086-.57.086-1.634 0-2.207-.368-2.438-2.195-4.096-4.818-4.37-2.925-.307-6.648 1.953-8.942 5.427-1.116 1.69-1.87 3.565-2.187 5.443-.123.728-.169 2.08-.093 2.75.193 1.704.822 3.078 1.903 4.156a6.531 6.531 0 0 0 1.87 1.313c2.368 1.13 4.99 1.155 7.295.071.996-.469 1.974-1.196 3.023-2.25 1.02-1.025 1.71-1.88 3.592-4.458 1.04-1.423 1.864-2.368 2.272-2.605l.15-.086-.019 3.091c-.018 2.993-.022 3.107-.123 3.561-.6 2.678-2.54 4.636-5.195 5.242l-.468.107-5.775.01c-4.734.008-5.85-.002-6.19-.056z" />
    </svg>
  ),
);
EitaaIcon.displayName = "EitaaIcon";

const BaleIcon: LucideIcon = forwardRef<SVGSVGElement, LucideProps>(
  ({ size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 1000 999.72"
      {...props}
    >
      <defs>
        <linearGradient
          id="bale-gradient"
          x1="800.4"
          y1="93.39"
          x2="93.57"
          y2="800.23"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#4cebb4" />
          <stop offset="1" stopColor="#2e2e74" />
        </linearGradient>
      </defs>
      <path
        d="M1010.36 547.36c-.73 17.77-2.6 36-6.85 53.41-1.54 16.48-6.36 32.54-10.76 48.52-5.14 19.5-12.48 38.33-19.9 57.17-6.77 15.66-14.35 30.91-22.26 46.08C942.92 766 934.93 779.2 926.29 792q-14.32 21-30.5 40.45c-11.18 13.13-22.68 26.09-35.15 37.92a503.68 503.68 0 0 1-51.3 43.55 453.44 453.44 0 0 1-48.44 31.56C742.06 956.74 722.16 966 702 974.6a548 548 0 0 1-65.89 21.86c-19.49 4.32-39 9.21-58.88 10.76-37 5.71-74.86 5.79-112.13 2.2-33.6-2.61-66.87-9.78-99.25-19.32l-.08-.58C210.19 944.18 82.32 816.07 34.94 661.2c-10.36-33.35-17.62-67.93-20.31-102.83-3.83-33.85-2-68-2.2-102q-.37-40.74-.08-81.64-.26-41.83 0-83.83c-.17-24-.08-47.95-.16-71.93s-.17-48.19.16-72.25c-.33-23.82-.08-47.63-.16-71.44-1.64-17.94 4.24-36.7 17.86-48.85C44.48 13.44 65.68 8.55 84 14.91c11.09 3.75 20.71 10.6 30.58 16.72 36 23.4 70.54 48.85 104.71 74.78a86.74 86.74 0 0 0 10.68-6.77A426.86 426.86 0 0 1 272.58 73.3a483.59 483.59 0 0 1 45.75-22.1c16.39-6.85 33.19-12.8 50.15-18.1 18.1-5 36.29-10.11 55-12.72a392.65 392.65 0 0 1 61.82-7.26 451.46 451.46 0 0 1 76.41 1.71A413.36 413.36 0 0 1 619 24c128.53 27 244.08 108.3 314.46 219a493 493 0 0 1 66.47 159.76c4.73 20.95 8.48 42.32 9.7 63.77a411.89 411.89 0 0 1 .73 80.83Z"
        transform="translate(-12 -12.14)"
        fill="url(#bale-gradient)"
      />
      <path
        d="M705.69 273.2a107.59 107.59 0 0 1 62.37 1.3c25.62 9.82 46.29 29.94 57.5 54.9 8.34 22.86 9.31 48.42.91 71.44-6.06 16.2-16.76 30.09-29.4 41.74q-16.7 16.49-33.21 33.14c-11.79 11.79-23.64 23.5-35.33 35.35-11.3 11.28-22.62 22.49-33.85 33.81-12.32 12.34-24.68 24.61-36.95 37-14 14-28.06 27.94-42 42-13.24 13.29-26.55 26.49-39.8 39.78s-26.77 26.71-40.1 40.11c-12.27 11.85-23.51 24.94-37.35 35.06a106.69 106.69 0 0 1-57.95 16c-20.98.31-44.18-8.99-61.1-25.65q-78.53-78.44-157-156.94c-12.82-12.66-21.38-29.07-26-46.38-4.75-23.86-1.94-49.51 10.31-70.75 9.37-16.54 23.79-29.65 40.19-39a107.52 107.52 0 0 1 57.86-9.73c21.38 3.21 42 13 56.91 28.76Q401.7 476 444.37 518.5c8.63-8.18 16.9-16.73 25.19-25.27q18-17.31 35.24-35.35c11.36-10.68 22.33-21.82 33.07-33.12 7.74-6.88 14.75-14.51 22.07-21.8 12-11.68 23.75-23.59 35.49-35.51 11.21-10.83 22.11-21.95 33.07-33 11.79-11.5 23.28-23.28 35-34.87a105.75 105.75 0 0 1 42.21-26.37Z"
        transform="translate(-12 -12.14)"
        fill="#fff"
      />
    </svg>
  ),
);
BaleIcon.displayName = "BaleIcon";

type ContactCard = {
  label: string;
  value: string;
  detail?: string;
  href: string;
  icon: LucideIcon;
  iconClassName?: string;
  accent: string;
  valueClassName?: string;
  detailClassName?: string;
  detailDir?: "ltr" | "rtl";
  dir?: "ltr" | "rtl";
  valueKind?: "address" | "handle" | "phone" | "url";
  iconOnly?: boolean;
};

const unit5 = DEFAULT_BRANCHES.find((branch) => branch.number === 5);
const unit5DirectionsUrl = unit5
  ? `https://www.google.com/maps/dir/?api=1&destination=${unit5.lat},${unit5.lng}`
  : "#about-us";

const centralContacts: ContactCard[] = [
  {
    label: "نشانی مرکزی",
    value: "مشهد، بلوار معلم، معلم ۶۹، مجتمع آموزشی بعثت",
    href: unit5DirectionsUrl,
    icon: MapPin,
    iconClassName: "bg-[#10b981]/12 text-[#059669]",
    accent: "#10b981",
    valueKind: "address",
    valueClassName:
      "block break-words text-[13px] font-semibold leading-5 text-[#111827] max-[640px]:text-[12px] max-[640px]:leading-5",
    detailClassName:
      "mt-1 block break-words text-[13px] font-semibold leading-5 text-[#111827] max-[640px]:mt-0.5 max-[640px]:text-[12px] max-[640px]:leading-5",
  },
  {
    label: "پاسخ‌گویی مرکزی",
    value: "۰۵۱ ۳۸۶۸ ۱۹۹۹",
    href: "tel:05138681999",
    icon: PhoneCall,
    iconClassName: "bg-[#0ea5e9]/12 text-[#0284c7]",
    accent: "#0ea5e9",
    valueKind: "phone",
    valueClassName:
      "block break-words text-[clamp(12px,1.1vw,17px)] font-extrabold leading-6 text-foreground max-[640px]:text-[12px] max-[640px]:leading-5",
    dir: "ltr",
  },
  {
    label: "ارتباط با پشتیبانی",
    value: "+۹۸ ۹۹۳ ۲۳۱ ۱۳۹۰",
    href: "https://t.me/besatcomputer_edu",
    icon: UserRound,
    iconClassName: "bg-[#f59e0b]/12 text-[#d97706]",
    accent: "#f59e0b",
    valueKind: "handle",
    valueClassName:
      "block break-words text-[clamp(12px,1.1vw,17px)] font-extrabold leading-6 text-foreground max-[640px]:text-[12px] max-[640px]:leading-5",
    detailClassName:
      "mt-1 block break-words text-[clamp(11px,0.95vw,14px)] font-semibold leading-5 text-muted max-[640px]:mt-0.5 max-[640px]:text-[10px] max-[640px]:leading-4",
    detailDir: "ltr",
    dir: "ltr",
  },
  {
    label: "وب‌سایت رسمی",
    value: "www.besat-r.com",
    href: "https://besat-r.com",
    icon: Globe2,
    iconClassName: "bg-[#8b5cf6]/12 text-[#7c3aed]",
    accent: "#8b5cf6",
    valueKind: "url",
    valueClassName:
      "block break-words text-[clamp(12px,1.1vw,17px)] font-extrabold leading-6 text-foreground max-[640px]:text-[12px] max-[640px]:leading-5",
    dir: "ltr",
  },
  {
    label: "کانال رسمی تلگرام",
    value: "@besatschool",
    href: "https://t.me/besatschool",
    icon: TelegramIcon,
    iconClassName: "bg-[#229ed9]/12 text-[#229ed9]",
    accent: "#229ed9",
    valueKind: "handle",
    iconOnly: true,
    dir: "ltr",
  },
  {
    label: "کانال رسمی ایتا",
    value: "@besatcomputer",
    href: "https://eitaa.com/besatcomputer",
    icon: EitaaIcon,
    iconClassName: "bg-[#ef6c35]/12 text-[#ef6c35]",
    accent: "#ef6c35",
    valueKind: "handle",
    iconOnly: true,
    dir: "ltr",
  },
  {
    label: "کانال رسمی بله",
    value: "@besatcomputer",
    href: "https://ble.ir/besatcomputer",
    icon: BaleIcon,
    iconClassName: "bg-[#e85d3f]/12 text-[#e85d3f]",
    accent: "#e85d3f",
    valueKind: "handle",
    iconOnly: true,
    dir: "ltr",
  },
  {
    label: "صفحه رسمی اینستاگرام",
    value: "@besatcomputer",
    href: "https://instagram.com/besatcomputer",
    icon: InstagramIcon,
    iconClassName: "bg-[#e4405f]/12 text-[#e4405f]",
    accent: "#e4405f",
    valueKind: "handle",
    iconOnly: true,
    dir: "ltr",
  },
];

function isExternalLink(href: string) {
  return href.startsWith("http");
}

export function ContactSection() {
  return (
    <section
      id="contact-us"
      data-scroll-section
      dir="rtl"
      aria-labelledby="contact-heading"
      className="box-border grid min-h-svh w-full content-center place-items-center border-t border-border/70 bg-background px-4 pt-16 pb-16 scroll-mt-0 max-[640px]:content-center max-[640px]:gap-5 max-[640px]:px-3 max-[640px]:pt-[var(--site-header-offset)] max-[640px]:pb-6 sm:px-6 sm:pt-20 sm:pb-20 lg:px-10 lg:pt-[clamp(7rem,9vw,9rem)] lg:pb-[clamp(2rem,3vw,3rem)]"
    >
      <div className="mx-auto grid w-full max-w-none gap-10 max-[640px]:gap-5 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start lg:gap-16">
        <div className="max-w-[430px] max-[640px]:max-w-none">
          <div className="max-[640px]:flex max-[640px]:min-w-0 max-[640px]:items-center max-[640px]:gap-2.5">
            <div className="inline-flex shrink-0 text-brand" aria-hidden="true">
              <PhoneCall
                className="size-16 max-[640px]:size-8"
                strokeWidth={1.5}
              />
            </div>

            <h2
              id="contact-heading"
              className="mt-4 min-w-0 max-w-[390px] text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.45] tracking-[-1.4px] text-foreground max-[640px]:mt-0 max-[640px]:text-[clamp(24px,7vw,32px)] max-[640px]:leading-tight"
            >
              تماس با ما
            </h2>
          </div>

          <p className="mt-5 max-w-[390px] text-base leading-[2.15] text-muted max-[640px]:mt-2 max-[640px]:text-[12px] max-[640px]:leading-[1.8]">
            برای ارتباط با مرکز، دریافت پاسخ‌گویی یا ارتباط با پشتیبانی، مسیر
            مناسب خودتان را انتخاب کنید. همه راه‌های ارتباطی در یک نگاه پیش روی
            شماست.
          </p>
        </div>

        <div className="w-full">
          <div className="relative w-full overflow-hidden rounded-[30px] border border-border/80 bg-surface/90 p-4 shadow-[0_24px_70px_var(--shadow-color)] backdrop-blur-xl sm:p-5 lg:p-6 max-[640px]:rounded-[20px] max-[640px]:p-2.5">
            <div className="relative mb-5 flex items-end justify-between gap-4 border-b border-border/70 pb-5 max-[640px]:mb-3 max-[640px]:pb-3">
              <div className="min-w-0">
                <h3 className="text-xl font-extrabold text-foreground max-[640px]:text-base sm:text-2xl">
                  راه‌های ارتباطی اصلی
                </h3>
              </div>

              <PhoneCall
                className="size-6 shrink-0 text-brand sm:size-9"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <div className="relative grid grid-cols-1 gap-2 sm:gap-3.5">
              {centralContacts
                .filter((contact) => !contact.iconOnly)
                .map((contact) => {
                  const Icon = contact.icon;
                  const external = isExternalLink(contact.href);

                  return (
                    <a
                      key={contact.label}
                      href={contact.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={`${contact.label}: ${contact.value}`}
                      title={contact.label}
                      role="listitem"
                      className="contact-card-link group relative isolate flex min-h-[92px] min-w-0 flex-row items-center gap-4 overflow-hidden rounded-[24px] border bg-background/72 p-3 no-underline shadow-[0_10px_28px_color-mix(in_srgb,var(--shadow-color)_45%,transparent)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-surface hover:shadow-[0_20px_42px_var(--shadow-color)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus max-[640px]:min-h-[68px] max-[640px]:gap-2.5 max-[640px]:rounded-[14px] max-[640px]:p-2 sm:min-h-[96px] sm:gap-5 sm:p-4"
                      style={
                        {
                          color: contact.accent,
                          "--contact-card-accent": contact.accent,
                          "--footer-contact-accent": contact.accent,
                        } as CSSProperties
                      }
                    >
                      <span className="relative flex min-w-0 shrink-0 items-center gap-2.5 max-[640px]:gap-2">
                        <span className="flex min-w-0 items-center gap-2.5 max-[640px]:flex-row max-[640px]:items-center max-[640px]:gap-2 sm:flex-row sm:items-center">
                          <span
                            className={`grid size-12 shrink-0 place-items-center rounded-[17px] transition-transform duration-200 group-hover:scale-110 max-[640px]:size-8 max-[640px]:rounded-[11px] ${contact.iconClassName ?? "bg-brand-soft text-brand"}`}
                          >
                            <Icon size={23} aria-hidden="true" />
                          </span>

                          <span className="min-w-0 text-[13px] font-bold leading-6 text-muted max-[640px]:text-[11px] max-[640px]:leading-4 sm:text-[15px]">
                            {contact.label}
                          </span>
                        </span>
                      </span>

                      <span className="relative min-w-0 flex-1 text-start">
                        <strong
                          dir={contact.dir}
                          className={`contact-card-value contact-card-value--${contact.valueKind ?? "address"} ${contact.valueClassName ?? "block break-words text-[clamp(13px,1.35vw,20px)] font-extrabold leading-6 text-foreground max-[640px]:text-[12px] max-[640px]:leading-5"}`}
                        >
                          {contact.value}
                        </strong>
                      </span>
                    </a>
                  );
                })}
            </div>

            <div
              className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3.5"
              role="list"
              aria-label="شبکه‌های اجتماعی"
            >
              {centralContacts
                .filter((contact) => contact.iconOnly)
                .map((contact) => {
                  const Icon = contact.icon;
                  const external = isExternalLink(contact.href);

                  return (
                    <a
                      key={contact.label}
                      href={contact.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={`${contact.label}: ${contact.value}`}
                      title={contact.label}
                      role="listitem"
                      className="footer-contact-link group relative inline-flex min-h-14 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-[18px] border bg-background/72 px-3 text-foreground no-underline backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-surface hover:shadow-[0_20px_42px_var(--shadow-color)] focus-visible:-translate-y-1 focus-visible:border-brand/40 focus-visible:bg-surface focus-visible:shadow-[0_20px_42px_var(--shadow-color)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus max-[640px]:min-h-12 max-[640px]:w-full max-[640px]:rounded-[15px] max-[640px]:px-2"
                      style={
                        {
                          color: contact.accent,
                          "--contact-card-accent": contact.accent,
                          "--footer-contact-accent": contact.accent,
                        } as CSSProperties
                      }
                    >
                      <Icon
                        className="relative transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110"
                        size={20}
                        strokeWidth={1.7}
                        style={{ color: contact.accent }}
                        aria-hidden="true"
                      />
                      <span className="relative whitespace-nowrap text-[13px] font-bold leading-5 text-foreground max-[640px]:text-[11px]">
                        {contact.label}
                      </span>
                    </a>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
