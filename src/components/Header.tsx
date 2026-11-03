"use client";

import { useState } from "react";
import Image from "next/image";
import { Drawer } from "antd";
import { Headset, Info, Menu, MessageCircle } from "lucide-react";

const links = [
  { label: "پشتیبانی", href: "/support", icon: Headset },
  { label: "تماس با ما", href: "/contact-us", icon: MessageCircle },
  { label: "درباره ما", href: "/about-us", icon: Info },
];

export function Header() {
  const [open, setOpen] = useState(false);

  const closeDrawer = () => setOpen(false);

  return (
    <header className="relative flex w-full min-w-0 items-start justify-between gap-3 border-b-0 border-border/70 pb-5 sm:items-center sm:border-b sm:pb-7">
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
          <strong className="block text-l leading-6 font-bold tracking-tight max-sm:drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] sm:text-lg sm:leading-7 max-sm:text-white">
            سامانه‌های مجموعه بعثت
          </strong>

          <span className="mt-0.5 block text-[10px] leading-5 max-sm:drop-shadow-[0_1px_5px_rgba(0,0,0,0.8)] sm:text-xs max-sm:text-white">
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
            className="group inline-flex min-h-8 items-center justify-start gap-1.5 rounded-lg border border-transparent px-2 py-1 text-[10px] font-medium text-muted transition-all duration-200 hover:border-border/80 hover:bg-white/75 hover:text-brand hover:shadow-[0_4px_14px_rgba(27,45,56,0.04)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus max-md:hidden sm:min-h-11 sm:justify-center sm:gap-2 sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-sm"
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

        <div
          className="flex size-10 cursor-pointer items-center justify-center rounded-2xl bg-white ring-1 ring-gray-400 md:hidden"
          onClick={() => setOpen(true)}
        >
          <Menu size={24} strokeWidth={2} className="text-black" />
        </div>

        <Drawer
          placement="bottom"
          open={open}
          onClose={closeDrawer}
          closable={false}
          size="auto"
          styles={{
            body: { padding: "20px 16px 28px" },
            section: {
              borderTopLeftRadius: "20px",
              borderTopRightRadius: "20px",
            },
          }}
        >
          <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-gray-300" />

          <div className="flex w-full flex-col gap-3">
            {links.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="group flex min-h-[68px] w-full items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 text-gray-700 transition-all duration-200 hover:border-orange-200 hover:bg-orange-50 hover:text-[#173e70] active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-white text-[#315f96] shadow-sm transition-colors group-hover:bg-orange-100 group-hover:text-primary-2">
                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>

                  <span className="text-sm font-semibold">{label}</span>
                </div>

                <span className="text-gray-400 transition-transform group-hover:-translate-x-1 group-hover:text-primary-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="size-4"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="m15 18-6-6 6-6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </Drawer>
      </nav>
    </header>
  );
}
