"use client";

import { useState } from "react";

import { Header } from "@/components/Header";
import Hero from "@/components/Hero";
import { BranchDetails } from "@/components/map/BranchDetails";
import { LinksPanel } from "@/components/links/LinksPanel";
import { SystemsIntroduction } from "@/components/systems-Introduction/SystemsIntroductions";

import type { Branch } from "@/components/map/types";

export default function Home() {
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  return (
    <main className="flex min-h-svh w-full min-w-0 flex-col">
      <div
        className="
          grid w-full min-w-0 grid-cols-1
          min-[761px]:h-svh
          min-[761px]:grid-cols-[1fr_1fr]
        "
      >
        <section
          className="
            relative isolate h-[500px] w-[calc(100%+7.5vw)]
            min-w-0 overflow-hidden
            mr-[-7.5vw]
            min-[761px]:h-svh
            min-[761px]:min-h-0
          "
          aria-label="اثر هنری مجموعه بعثت"
        >
          <Hero />
        </section>

        <section
          className="
            flex min-w-0 flex-col gap-8
            px-6 py-10
            md:px-12 xl:px-20
          "
        >
          {selectedBranch ? (
            <BranchDetails
              branch={selectedBranch}
              onBack={() => setSelectedBranch(null)}
            />
          ) : (
            <>
              <Header />
              <LinksPanel />
            </>
          )}
        </section>
      </div>

      <section className="w-full min-w-0">
        <SystemsIntroduction />
      </section>
    </main>
  );
}
