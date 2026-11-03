"use client";

import { useState } from "react";

import { Header } from "@/components/Header";
import Hero from "@/components/Hero";
import { BranchDetails } from "@/components/map/BranchDetails";
import { LinksPanel } from "@/components/links/LinksPanel";
import { SystemsIntroductions } from "@/components/systems-Introduction/SystemsIntroductions";

import type { Branch } from "@/components/map/types";
import BranchMap from "@/components/map";

export default function Home() {
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  return (
    <main className="flex min-h-svh w-full min-w-0 flex-col">
      <div
        className="
          grid h-svh w-full min-w-0 grid-cols-1
          grid-rows-[350px_minmax(0,1fr)]
          min-[761px]:h-svh
          min-[761px]:grid-cols-[1fr_1fr]
          min-[761px]:grid-rows-1
        "
      >
        <section
          className="
            relative isolate -mx-[7.5vw]
            h-[350px] w-[calc(100%+15vw)]
            min-w-0 overflow-hidden
            min-[761px]:mx-0
            min-[761px]:mr-[-7.5vw]
            min-[761px]:h-svh
            min-[761px]:w-[calc(100%+7.5vw)]
            min-[761px]:min-h-0
          "
          aria-label="اثر هنری مجموعه بعثت"
        >
          <Hero />

          <div className="absolute inset-x-0 top-0 z-20 px-6 pt-5 min-[761px]:hidden">
            <Header />
          </div>
        </section>

        <section
          className="
            flex min-h-0 min-w-0 flex-col overflow-hidden
            px-6 py-5
            min-[761px]:gap-8
            min-[761px]:px-12 min-[761px]:py-10
            xl:px-20
          "
        >
          <div className="hidden min-[761px]:block">
            <Header />
          </div>

          <div className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden">
            <LinksPanel />
          </div>
        </section>
      </div>

      <section className="w-full min-w-0">
        <SystemsIntroductions />
      </section>

      <section
        className={`
          grid w-full min-w-0 gap-6
          transition-[grid-template-columns] duration-500 ease-in-out
          ${selectedBranch ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}
        `}
      >
        <div className="h-screen min-h-[500px] min-w-0 overflow-hidden">
          <BranchMap
            onBranchClick={(branch: Branch) => setSelectedBranch(branch)}
          />
        </div>

        {selectedBranch && (
          <div className="min-w-0">
            <BranchDetails
              branch={selectedBranch}
              onBack={() => setSelectedBranch(null)}
            />
          </div>
        )}
      </section>
    </main>
  );
}
