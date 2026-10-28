import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "مجموعه بعثت | درگاه سامانه‌ها",
  description: "درگاه دسترسی یکپارچه به سامانه‌های مجموعه بعثت.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="m-0 bg-[#f8faf9] font-sans text-[#1b2d38]">{children}</body>
    </html>
  );
}
