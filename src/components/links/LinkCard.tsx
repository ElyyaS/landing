import { ArrowUpLeft, MoveDown } from "lucide-react";
import type { PortalSystem } from "@/types/system";

const iconStyles = [
  "border-[#d7e2ff] bg-[#e9efff] text-[#4169e1]",
  "border-[#c1efd9] bg-[#dcf8ec] text-[#079669]",
  "border-[#e4d3ff] bg-[#f1e7ff] text-[#8b4cdb]",
  "border-[#ffe0b8] bg-[#fff0dc] text-[#d98216]",
  "border-[#ffd1d9] bg-[#ffe7eb] text-[#db4967]",
  "border-[#c1e9ed] bg-[#dcf5f7] text-[#168a9b]"
] as const;

export { iconStyles };

type LinkCardProps = {
  system: PortalSystem;
  index: number;
};

export function LinkCard({ system, index }: LinkCardProps) {
  const Icon = system.icon;
  const hasLink = Boolean(system.href && system.href !== "#");

  return (
    <article
      className="group relative flex w-full min-w-0 flex-wrap items-center gap-3.5 overflow-hidden rounded-[17px] border border-[rgba(120,150,170,0.18)] bg-white p-4 shadow-[0_3px_12px_rgba(15,35,55,0.035)] transition-[border-color,box-shadow,transform] duration-[220ms] ease-in-out hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(15,35,55,0.075)] motion-reduce:transform-none motion-reduce:transition-none min-[761px]:flex-nowrap min-[761px]:gap-[clamp(14px,2vw,24px)] min-[761px]:rounded-[20px] min-[761px]:p-[clamp(16px,2.2vw,24px)]"
      aria-labelledby={`system-title-${system.id}`}
    >
      <div
        className={`grid size-[50px] shrink-0 place-items-center rounded-[15px] border transition-[transform,border-radius] duration-[220ms] group-hover:scale-105 group-hover:-rotate-3 group-hover:rounded-[20px] motion-reduce:transition-none min-[761px]:size-[60px] min-[761px]:rounded-[18px] ${iconStyles[index % 6]}`}
        aria-hidden="true"
      >
        <Icon size={27} strokeWidth={1.8} />
      </div>

      <div className="min-w-0 flex-[1_1_calc(100%-70px)] min-[761px]:flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-extrabold tabular-nums text-[#4169e1]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <h3 className="m-0 text-[clamp(15px,1.25vw,18px)] leading-[1.8] font-bold text-[#172a3a]" id={`system-title-${system.id}`}>{system.title}</h3>
        </div>

        <p className="mt-[5px] text-[13px] leading-[1.9] text-[#718096]">{system.description}</p>
      </div>

      <div className="flex w-full shrink-0 flex-wrap items-center justify-start gap-[9px] ps-16 min-[761px]:w-auto min-[761px]:justify-end min-[761px]:ps-0">
        {hasLink && (
          <a
            className="inline-flex min-h-[39px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-transparent bg-[#172f49] px-3 text-xs leading-normal font-bold text-white transition-[color,background,border-color,box-shadow,transform] duration-200 hover:-translate-y-px hover:bg-[#254b70] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#4169e14d] motion-reduce:transform-none motion-reduce:transition-none min-[761px]:min-h-[42px] min-[761px]:px-[15px]"
            href={system.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`ورود به ${system.title} در زبانه جدید`}
          >
            <span>ورود به سامانه</span>
            <ArrowUpLeft size={17} />
          </a>
        )}

        <a
          className="inline-flex min-h-[39px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#d9e5ef] bg-[linear-gradient(135deg,#fff_0%,#f2f7ff_100%)] px-3 text-xs font-bold text-[#315a83] shadow-[0_3px_10px_rgba(36,76,115,0.05)] transition-[color,background,border-color,box-shadow,transform] duration-200 hover:-translate-y-px hover:border-[#a8c4ef] hover:bg-[linear-gradient(135deg,#edf4ff_0%,#e1ecff_100%)] hover:text-[#234fb4] hover:shadow-[0_7px_18px_rgba(65,105,225,0.12)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#4169e14d] motion-reduce:transform-none motion-reduce:transition-none min-[761px]:min-h-[42px] min-[761px]:px-[15px]"
          href={`#system-intro-${system.id}`}
          aria-label={`معرفی ${system.title}`}
        >
          <MoveDown size={15} />
        </a>
      </div>
    </article>
  );
}
