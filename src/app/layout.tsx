
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "مجموعه بعثت | درگاه سامانه‌ها",
  description: "درگاه دسترسی یکپارچه به سامانه‌های مجموعه بعثت.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="m-0 min-h-screen bg-[#f8faf9] font-sans text-[#1b2d38]">
        <main className="mx-auto min-h-screen w-[85%] min-w-0">
          {children}
        </main>
      </body>
    </html>
  );
}
