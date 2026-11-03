import { Headset, Info, MessageCircle } from "lucide-react";
import Image from "next/image";

const links = [
  { label: "پشتیبانی", href: "/support", icon: Headset },
  { label: "تماس با ما", href: "/contact-us", icon: MessageCircle },
  { label: "درباره ما", href: "/about-us", icon: Info },
];

export function Header() {
  return (
    <header className="relative flex w-full min-w-0 items-start justify-between gap-3 border-b-0 sm:border-b border-border/70 pb-5 sm:items-center sm:pb-7">
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
        <div className="group relative grid size-11 shrink-0 place-items-center rounded-[15px] border border-white/90 bg-white/75 p-1 shadow-[0_5px_20px_rgba(27,45,56,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(22,125,120,0.12)] sm:size-[62px] sm:rounded-[20px]">
          <div className="absolute inset-1 rounded-[11px] bg-brand-soft/60 sm:rounded-[15px]" />
          <Image
            src="/logo/LOGO-BESAT.svg"
            alt="لوگوی مجموعه بعثت"
            width={64}
            height={64}
            className="relative size-full object-contain"
            priority
          />
        </div>

        <div className="min-w-0">
          <strong className="block text-[12px] leading-6 font-bold tracking-tight text-foreground sm:text-lg sm:leading-7">
            سامانه‌های مجموعه بعثت
          </strong>
          <span className="mt-0.5 block text-[10px] leading-5 text-muted sm:text-xs">
            درگاه یکپارچه سامانه‌ها
          </span>
        </div>
      </div>

      <nav
        aria-label="لینک‌های راهنما"
        className="flex shrink-0 flex-col items-start gap-1 sm:w-auto sm:flex-row sm:items-center sm:gap-2.5"
      >
        {links.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            className="
              group inline-flex min-h-8 items-center justify-start gap-1.5
              rounded-lg border border-transparent px-2 py-1
              text-[10px] font-medium text-muted
              transition-all duration-200
              hover:border-border/80 hover:bg-white/75 hover:text-brand
              hover:shadow-[0_4px_14px_rgba(27,45,56,0.04)]
              focus-visible:outline-2 focus-visible:outline-offset-2
              focus-visible:outline-focus
              sm:min-h-11 sm:justify-center sm:gap-2 sm:rounded-xl
              sm:px-3.5 sm:py-2 sm:text-sm
            "
          >
            <Icon
              size={15}
              strokeWidth={1.8}
              className="shrink-0 transition-transform duration-200 group-hover:scale-110 sm:size-4"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">{label}</span>
          </a>
        ))}
      </nav>
    </header>
  );
}
