"use client";

import { useState } from "react";

import { Header } from "@/components/Header";
import BranchMap from "@/components/map/BranchMap";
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
          min-[761px]:min-h-svh
          min-[761px]:grid-cols-2
        "
      >
        {/* نیمه اطلاعات / لینک‌ها */}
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

        <section
          className="
            map-panel relative min-h-[500px]
            w-full min-w-0
            min-[761px]:min-h-svh
          "
          aria-label="نقشه شعب مجموعه"
        >
          <BranchMap
            title="شعب مجموعه بعثت"
            locationLabel="مشهد، استان خراسان رضوی"
            onBranchClick={(branch) => {
              setSelectedBranch(branch);

              return false;
            }}
          />
        </section>
      </div>

      <section className="w-full min-w-0">
        <SystemsIntroduction />
      </section>
    </main>
  );
}
