import { ArrowUpLeft, ExternalLink } from "lucide-react";
import type { PortalSystem } from "@/types/system";

const cardThemes = [
  {
    accent: "#4169e1",
    soft: "rgba(65,105,225,0.09)",
    border: "rgba(65,105,225,0.18)",
  },
  {
    accent: "#079669",
    soft: "rgba(7,150,105,0.09)",
    border: "rgba(7,150,105,0.18)",
  },
  {
    accent: "#8b4cdb",
    soft: "rgba(139,76,219,0.09)",
    border: "rgba(139,76,219,0.18)",
  },
  {
    accent: "#d98216",
    soft: "rgba(217,130,22,0.10)",
    border: "rgba(217,130,22,0.2)",
  },
  {
    accent: "#db4967",
    soft: "rgba(219,73,103,0.09)",
    border: "rgba(219,73,103,0.18)",
  },
  {
    accent: "#168a9b",
    soft: "rgba(22,138,155,0.09)",
    border: "rgba(22,138,155,0.18)",
  },
] as const;

type SystemIntroductionCardProps = {
  system: PortalSystem;
  index: number;
};

export function SystemIntroductionCard({
  system,
  index,
}: SystemIntroductionCardProps) {
  const Icon = system.icon;
  const theme = cardThemes[index % cardThemes.length];
  const hasLink = Boolean(system.href && system.href !== "#");
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      id={`system-intro-${system.id}`}
      aria-labelledby={`system-intro-title-${system.id}`}
      className="group relative flex min-h-[270px] w-full min-w-0 scroll-mt-8 flex-col overflow-hidden rounded-[26px] border border-border/70 bg-white/75 p-5 shadow-[0_6px_24px_rgba(27,45,56,0.035)] backdrop-blur-xl transition-[transform,border-color,box-shadow,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-border-hover hover:bg-white/95 hover:shadow-[0_18px_42px_rgba(27,45,56,0.085)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6"
      style={{ scrollMarginTop: "2rem" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-10 -top-12 size-36 rounded-full blur-3xl transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundColor: theme.soft,
          opacity: 0.8,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute end-0 top-8 h-16 w-1 rounded-s-full opacity-70 transition-all duration-300 group-hover:h-24 group-hover:opacity-100"
        style={{ backgroundColor: theme.accent }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div
          className="grid size-14 shrink-0 place-items-center rounded-[19px] border transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 motion-reduce:transition-none sm:size-16 sm:rounded-[22px]"
          style={{
            color: theme.accent,
            backgroundColor: theme.soft,
            borderColor: theme.border,
          }}
          aria-hidden="true"
        >
          <Icon size={28} strokeWidth={1.7} />
        </div>

        <span
          className="select-none text-[42px] leading-none font-black tracking-tighter opacity-[0.13] transition-opacity duration-300 group-hover:opacity-30 sm:text-[50px]"
          style={{ color: theme.accent }}
          aria-hidden="true"
        >
          {number}
        </span>
      </div>

      <div className="relative mt-6 flex-1">
        <span
          className="mb-2 block text-[11px] font-bold tracking-wide"
          style={{ color: theme.accent }}
        >
          معرفی سامانه
        </span>

        <h3
          id={`system-intro-title-${system.id}`}
          className="text-base leading-8 font-extrabold text-foreground sm:text-lg"
        >
          {system.title}
        </h3>

        <p className="mt-2 text-sm leading-7 text-muted">
          {system.description}
        </p>
      </div>

      <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
        <span className="text-xs font-medium text-muted">جزئیات سامانه</span>

        <a
          href={hasLink ? system.href : "#systems-introduction"}
          target={hasLink ? "_blank" : undefined}
          rel={hasLink ? "noopener noreferrer" : undefined}
          aria-label={
            hasLink
              ? `ورود به ${system.title} در زبانه جدید`
              : "بازگشت به ابتدای معرفی سامانه‌ها"
          }
          className="inline-flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition-colors duration-200 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          style={{ color: theme.accent }}
        >
          {hasLink ? "ورود به سامانه" : "بازگشت به بالا"}
          {hasLink ? (
            <ExternalLink size={15} aria-hidden="true" />
          ) : (
            <ArrowUpLeft size={15} aria-hidden="true" />
          )}
        </a>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 bottom-0 h-px origin-right scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: theme.accent }}
      />
    </article>
  );
}
