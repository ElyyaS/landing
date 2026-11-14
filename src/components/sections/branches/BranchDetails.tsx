"use client";

import {
  ArrowUpLeft,
  Check,
  ChevronLeft,
  Copy,
  LocateFixed,
  MapPin,
  Navigation,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { googleMapsUrl } from "./data";
import styles from "./BranchDetails.module.css";
import type { Branch } from "./types";

type BranchDetailsProps = {
  branch: Branch;
  onBack: () => void;
};

export function BranchDetails({ branch, onBack }: BranchDetailsProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const coordinates = `${branch.lat.toFixed(6)}, ${branch.lng.toFixed(6)}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${branch.lat},${branch.lng}`;

  useEffect(() => {
    if (copyState === "idle") return;

    const timer = window.setTimeout(() => setCopyState("idle"), 3000);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  async function copyLocation() {
    try {
      await navigator.clipboard.writeText(coordinates);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <section
      dir="rtl"
      className={styles.panel}
      aria-label={`معرفی ${branch.name}`}
    >
      <header className={styles.toolbar}>
        <span className={styles.collection}>
          <span /> مجموعه‌های بعثت
        </span>

        <button
          type="button"
          onClick={onBack}
          className={styles.close}
          aria-label="بستن معرفی شعبه و بازگشت به نقشه"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </header>

      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>آشنایی با شعبه</span>

          <h2>
            {branch.name}
            <span className={styles.titleDot}>.</span>
          </h2>

          <p>
            یک مقصد از مجموعهٔ بعثت؛ موقعیت این شعبه را بشناسید و مسیر رسیدن به
            آن را پیدا کنید.
          </p>

          <span className={styles.watermark} aria-hidden="true">
            {branch.number != null ? (
              branch.number.toLocaleString("fa-IR", {
                minimumIntegerDigits: 2,
              })
            ) : (
              <MapPin size={100} strokeWidth={1} />
            )}
          </span>
        </div>

        <div className={styles.facts}>
          <div>
            <MapPin size={18} aria-hidden="true" />
            <span>
              شهر<strong>مشهد</strong>
            </span>
          </div>

          <div>
            <LocateFixed size={18} aria-hidden="true" />
            <span>
              مجموعه
              <strong>
                بعثت
                {branch.number != null
                  ? ` · شعبه ${branch.number.toLocaleString("fa-IR")}`
                  : ""}
              </strong>
            </span>
          </div>
        </div>

        <section className={styles.location} aria-label="موقعیت شعبه">
          <div className={styles.sectionHeading}>
            <h3>مقصد شما، اینجاست</h3>
            <span>موقعیت جغرافیایی</span>
          </div>

          <p>
            برای مشاهدهٔ اطراف شعبه، موقعیت را روی نقشه باز کنید. می‌توانید
            مختصات را هم کپی و در مسیریاب دلخواه وارد کنید.
          </p>

          <div className={styles.coordinateBox}>
            <div>
              <span>مختصات شعبه</span>
              <bdi>{coordinates}</bdi>
            </div>

            <button
              type="button"
              onClick={copyLocation}
              aria-label="کپی مختصات شعبه"
              className={styles.copy}
            >
              {copyState === "copied" ? (
                <Check size={17} aria-hidden="true" />
              ) : (
                <Copy size={17} aria-hidden="true" />
              )}
            </button>
          </div>

          <span className={styles.copyStatus} role="status" aria-live="polite">
            {copyState === "copied"
              ? "مختصات کپی شد"
              : copyState === "error"
                ? "کپی انجام نشد؛ مختصات بالا را انتخاب و کپی کنید."
                : ""}
          </span>

          <a
            href={googleMapsUrl(branch)}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mapLink}
          >
            مشاهده در گوگل‌مپ <ArrowUpLeft size={17} aria-hidden="true" />
          </a>
        </section>
      </div>

      <footer className={styles.footer}>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.directions}
        >
          <Navigation size={18} aria-hidden="true" />
          <span>مسیریابی به این شعبه</span>
          <ArrowUpLeft size={19} aria-hidden="true" />
        </a>

        <button type="button" onClick={onBack} className={styles.back}>
          مشاهدهٔ شعب دیگر <ChevronLeft size={15} aria-hidden="true" />
        </button>
      </footer>
    </section>
  );
}
