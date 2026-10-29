import { MoveDown } from "lucide-react";
import type { PortalSystem } from "@/types/system";

const iconStyles = [
  "border-[#d7e2ff] bg-[#e9efff] text-[#4169e1]",
  "border-[#c1efd9] bg-[#dcf8ec] text-[#079669]",
  "border-[#e4d3ff] bg-[#f1e7ff] text-[#8b4cdb]",
  "border-[#ffe0b8] bg-[#fff0dc] text-[#d98216]",
  "border-[#ffd1d9] bg-[#ffe7eb] text-[#db4967]",
  "border-[#c1e9ed] bg-[#dcf5f7] text-[#168a9b]",
] as const;

export { iconStyles };

type LinkCardProps = {
  system: PortalSystem;
  index: number;
};

export function LinkCard({ system, index }: LinkCardProps) {
  const Icon = system.icon;
  const hasLink = Boolean(system.href && system.href !== "#");

  const cardClassName =
    "group relative flex w-full min-w-0 flex-wrap items-center gap-3.5 overflow-hidden rounded-[20px] border border-white/80 bg-white/65 p-4 shadow-[0_8px_30px_rgba(27,45,56,0.055)] backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border-hover hover:bg-white/85 hover:shadow-[0_16px_40px_rgba(22,125,120,0.12)] motion-reduce:transform-none motion-reduce:transition-none min-[761px]:flex-nowrap min-[761px]:gap-[clamp(14px,2vw,24px)] min-[761px]:rounded-[24px] min-[761px]:p-[clamp(16px,2.2vw,24px)]";

  const content = (
    <>
      <div
        className={`grid size-[50px] shrink-0 place-items-center rounded-[15px] border transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 motion-reduce:transition-none min-[761px]:size-[60px] min-[761px]:rounded-[18px] ${iconStyles[index % iconStyles.length]}`}
        aria-hidden="true"
      >
        <Icon size={27} strokeWidth={1.8} />
      </div>

      <div className="min-w-0 flex-[1_1_calc(100%-70px)] min-[761px]:flex-1">
        <h3
          className="m-0 text-[clamp(15px,1.25vw,18px)] leading-[1.8] font-bold text-foreground"
          id={`system-title-${system.id}`}
        >
          {system.title}
        </h3>

        <p className="mt-1 text-[13px] leading-[1.9] text-muted">
          {system.description}
        </p>
      </div>
    </>
  );

  return (
    <article
      className={`${cardClassName} ${hasLink ? "cursor-pointer" : ""}`}
      aria-labelledby={`system-title-${system.id}`}
    >
      {hasLink ? (
        <a
          href={system.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`ورود به ${system.title} در زبانه جدید`}
          className="flex min-w-0 flex-1 flex-wrap items-center gap-3.5 text-start no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus min-[761px]:flex-nowrap min-[761px]:gap-[clamp(14px,2vw,24px)]"
        >
          {content}
        </a>
      ) : (
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3.5 min-[761px]:flex-nowrap min-[761px]:gap-[clamp(14px,2vw,24px)]">
          {content}
        </div>
      )}

      <div className="flex w-full shrink-0 items-center justify-start ps-16 min-[761px]:w-auto min-[761px]:justify-end min-[761px]:ps-0">
        <a
          href={`#system-intro-${system.id}`}
          aria-label={`رفتن به معرفی ${system.title}`}
          title={`معرفی ${system.title}`}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-white/70 text-brand transition-all duration-300 hover:border-brand/20 hover:bg-brand-soft hover:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <MoveDown size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
