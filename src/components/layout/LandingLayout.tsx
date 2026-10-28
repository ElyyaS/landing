import type { ReactNode } from "react";
import { LinksPanel } from "@/components/links/LinksPanel";

type LandingLayoutProps = {
  children?: ReactNode;
};

export function LandingLayout({ children }: LandingLayoutProps) {
  return (
    <main dir="rtl" className="flex min-h-screen flex-col lg:flex-row">
      <LinksPanel />

      <section className="relative min-h-[50vh] flex-1 bg-slate-950">
        {children}
      </section>
    </main>
  );
}
