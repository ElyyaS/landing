import Image from "next/image";
import Link from "next/link";

export function BrandLogo() {
  return (
    <Link
      href="https://YOUR-MAIN-WEBSITE.COM"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="ورود به سایت اصلی مجموعه بعثت"
      className="relative block size-16 shrink-0"
    >
      <Image
        src="/logo/LOGO-BESAT.svg"
        alt="لوگوی مجموعه بعثت"
        width={64}
        height={64}
        className="relative size-full object-contain"
        priority
      />
    </Link>
  );
}
