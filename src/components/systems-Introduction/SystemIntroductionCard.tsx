import { ArrowUpLeft, ExternalLink } from "lucide-react";
import type { CSSProperties } from "react";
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
    border: "rgba(217,130,22,0.20)",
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

function SystemArtwork({
  system,
  number,
  accent,
}: {
  system: PortalSystem;
  number: string;
  accent: string;
}) {
  const Icon = system.icon;

  const artworkColors = {
    "--art-accent": accent,
    "--art-dark": `color-mix(in srgb, ${accent} 75%, black)`,
    "--art-mid": `color-mix(in srgb, ${accent} 62%, white)`,
    "--art-light": `color-mix(in srgb, ${accent} 29%, white)`,
    "--art-pale": `color-mix(in srgb, ${accent} 10%, white)`,
    "--art-border": `color-mix(in srgb, ${accent} 35%, transparent)`,
    "--art-glow": `color-mix(in srgb, ${accent} 18%, transparent)`,
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      style={artworkColors}
      className="relative isolate flex h-56 w-full shrink-0 items-center justify-center overflow-hidden lg:h-full lg:min-h-[310px] lg:w-[43%]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,var(--art-glow),var(--art-pale)_50%,transparent_78%)]" />

      <div className="absolute left-1/2 top-1/2 size-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--art-glow)] blur-[60px] transition-transform duration-700 group-hover:scale-125 motion-reduce:transition-none" />

      <div
        className="absolute bottom-[12%] h-[76%] w-[53%] max-w-[220px] border border-[var(--art-border)] bg-gradient-to-br from-white/80 via-[var(--art-light)] to-[var(--art-pale)] shadow-[0_18px_48px_var(--art-glow),inset_0_2px_10px_rgba(255,255,255,0.9)]"
        style={{
          clipPath:
            "polygon(50% 0%,92% 22%,100% 40%,100% 100%,0% 100%,0% 40%,8% 22%)",
        }}
      />

      <div
        className="absolute bottom-[15%] h-[65%] w-[43%] max-w-[178px] bg-gradient-to-b from-[var(--art-mid)] via-[var(--art-light)] to-white/30"
        style={{
          clipPath:
            "polygon(50% 0%,91% 22%,100% 40%,100% 100%,0% 100%,0% 40%,9% 22%)",
        }}
      />

      <div
        className="absolute bottom-[18%] h-[58%] w-[38%] max-w-[158px] bg-gradient-to-b from-[var(--art-mid)] via-[var(--art-light)] to-[var(--art-mid)] p-px"
        style={{
          clipPath:
            "polygon(50% 0%,92% 23%,100% 41%,100% 100%,0% 100%,0% 41%,8% 23%)",
        }}
      >
        <div
          className="h-full w-full bg-gradient-to-b from-white/80 via-[var(--art-pale)] to-white/80"
          style={{
            clipPath:
              "polygon(50% 0%,92% 23%,100% 41%,100% 100%,0% 100%,0% 41%,8% 23%)",
          }}
        />
      </div>

      <div className="pointer-events-none absolute left-1/2 top-[54%] h-[39%] w-[82%] max-w-[330px] -translate-x-1/2 -translate-y-1/2 rotate-[-27deg] rounded-[50%] border-[3px] border-[var(--art-mid)] shadow-[0_0_14px_var(--art-glow)] transition-transform duration-700 group-hover:rotate-[-18deg] motion-reduce:transition-none" />

      <div className="pointer-events-none absolute left-1/2 top-[54%] h-[33%] w-[72%] max-w-[290px] -translate-x-1/2 -translate-y-1/2 rotate-[23deg] rounded-[50%] border border-[var(--art-accent)] transition-transform duration-700 group-hover:rotate-[30deg] motion-reduce:transition-none" />

      <div className="absolute left-1/2 top-[48%] flex h-[33%] w-[38%] max-w-[152px] -translate-x-[37%] -translate-y-1/2 rotate-[10deg] items-center justify-center rounded-[24px] border border-white/80 bg-gradient-to-br from-[var(--art-light)] via-[var(--art-pale)] to-white/60 shadow-[0_12px_30px_var(--art-glow)] backdrop-blur-sm transition-transform duration-500 group-hover:translate-y-[-57%] group-hover:rotate-[15deg] motion-reduce:transition-none" />

      <div className="absolute left-1/2 top-[49%] flex h-[34%] w-[38%] max-w-[152px] -translate-x-[61%] -translate-y-1/2 -rotate-[7deg] items-center justify-center rounded-[24px] border border-white/90 bg-gradient-to-br from-white/90 via-[var(--art-pale)] to-[var(--art-light)] shadow-[0_15px_35px_var(--art-glow),inset_0_2px_6px_rgba(255,255,255,0.95)] backdrop-blur-md transition-transform duration-500 group-hover:translate-y-[-57%] group-hover:-rotate-[11deg] motion-reduce:transition-none">
        <div className="flex size-[66%] items-center justify-center rounded-[20px] border border-[var(--art-border)] bg-gradient-to-br from-[var(--art-light)] to-white/75 text-[var(--art-dark)] shadow-inner">
          <Icon className="size-10 lg:size-12" strokeWidth={1.35} />
        </div>
      </div>

      <div className="absolute left-[17%] top-[21%] size-5 rotate-45 rounded-[6px] border border-[var(--art-border)] bg-gradient-to-br from-white/90 to-[var(--art-light)] shadow-[0_5px_12px_var(--art-glow)]" />

      <div className="absolute right-[15%] top-[32%] size-3 rotate-45 rounded-[4px] border border-[var(--art-border)] bg-[var(--art-light)]" />

      <div className="absolute bottom-[30%] right-[17%] size-2 rounded-full bg-[var(--art-accent)] shadow-[0_0_12px_var(--art-glow)]" />

      <div className="absolute bottom-[10%] h-[9%] w-[53%] max-w-[220px] rounded-[50%] border border-white/90 bg-gradient-to-b from-white/85 to-[var(--art-light)] shadow-[0_9px_22px_var(--art-glow)]" />

      <div className="absolute bottom-[8%] h-[3px] w-[42%] rounded-full bg-gradient-to-r from-transparent via-[var(--art-mid)] to-transparent shadow-[0_0_10px_var(--art-glow)]" />

      <div className="absolute bottom-[4%] h-6 w-[60%] rounded-[50%] bg-[var(--art-glow)] blur-xl" />
    </div>
  );
}

export function SystemIntroductionCard({
  system,
  index,
}: SystemIntroductionCardProps) {
  const Icon = system.icon;
  const theme = cardThemes[index % cardThemes.length];

  const hasLink = Boolean(system.href && system.href !== "#");

  const number = String(index + 1).padStart(2, "0");
  const reversed = index % 2 === 1;

  const accentStyle: CSSProperties = {
    color: theme.accent,
    backgroundColor: theme.soft,
    borderColor: theme.border,
  };

  return (
    <article
      id={`system-intro-${system.id}`}
      aria-labelledby={`system-intro-title-${system.id}`}
      dir="rtl"
      className={[
        "group relative isolate flex w-full min-w-0 scroll-mt-8 flex-col overflow-hidden",
        "rounded-[28px] border border-border/70 bg-white/85",
        "shadow-[0_8px_32px_rgba(27,45,56,0.045)]",
        "transition-[transform,box-shadow,border-color] duration-300 ease-out",
        "hover:-translate-y-1 hover:border-border-hover",
        "hover:shadow-[0_22px_55px_rgba(27,45,56,0.09)]",
        "motion-reduce:transform-none motion-reduce:transition-none",
        "lg:min-h-[310px]",
        reversed ? "lg:flex-row-reverse" : "lg:flex-row",
      ].join(" ")}
    >
      <div className="relative z-10 flex min-w-0 flex-1 flex-col p-6 sm:p-8 lg:justify-center lg:p-10">
        <div className="flex items-start justify-between gap-4">
          <div
            className="grid size-14 shrink-0 place-items-center rounded-[19px] border sm:size-16 sm:rounded-[22px]"
            style={accentStyle}
          >
            <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
          </div>
        </div>

        <div className="mt-6 max-w-2xl">
          <div className="mb-2 flex items-center gap-2">
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: theme.accent }}
            />

            <span
              className="text-[11px] font-bold tracking-wide"
              style={{ color: theme.accent }}
            >
              معرفی سامانه
            </span>
          </div>

          <h3
            id={`system-intro-title-${system.id}`}
            className="text-lg font-extrabold leading-9 text-foreground sm:text-xl"
          >
            {system.title}
          </h3>

          <p className="mt-3 text-sm leading-8 text-muted">
            {system.description}
          </p>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-border/70 pt-4">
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
      </div>

      <SystemArtwork system={system} number={number} accent={theme.accent} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 bottom-0 z-20 h-px origin-right scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{ backgroundColor: theme.accent }}
      />
    </article>
  );
}
