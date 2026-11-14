"use client";

import { useState } from "react";
import BranchMap from "./BranchMap";
import { BranchDetails } from "./BranchDetails";
import type { Branch } from "./types";
import styles from "./BranchesSection.module.css";

export function BranchesSection() {
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  return (
    <section
      id="about-us"
      data-scroll-section
      aria-labelledby="branches-heading"
      className={[styles.section, selectedBranch ? styles.withDetails : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <h2 id="branches-heading" className="sr-only">
        شعب مجموعه بعثت در مشهد
      </h2>

      <div className={styles.mapShell}>
        <BranchMap onBranchClick={setSelectedBranch} />
      </div>

      {selectedBranch && (
        <div className={styles.detailsShell}>
          <BranchDetails
            key={selectedBranch.id}
            branch={selectedBranch}
            onBack={() => setSelectedBranch(null)}
          />
        </div>
      )}
    </section>
  );
}
