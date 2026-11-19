import { Clock3, MoveDown } from "lucide-react";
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
  const isComingSoon = system.status === "coming-soon";
  const hasLink = !isComingSoon && Boolean(system.href && system.href !== "#");

  const cardClassName =
    "theme-link-card group relative flex min-h-0 w-full min-w-0 flex-nowrap items-center gap-[clamp(6px,0.8dvh,8px)] overflow-hidden rounded-2xl border border-white/80 bg-white/75 p-[clamp(5px,1.1dvh,12px)] shadow-[0_4px_18px_rgba(27,45,56,0.045)] backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border-hover hover:bg-white/90 hover:shadow-[0_12px_30px_rgba(22,125,120,0.10)] motion-reduce:transform-none motion-reduce:transition-none min-[761px]:gap-[clamp(8px,1.1dvh,24px)] min-[761px]:rounded-[24px] min-[761px]:p-[clamp(7px,1.5dvh,24px)]";

  const content = (
    <>
      <div
        className={`theme-link-card-icon grid size-[clamp(30px,5dvh,44px)] shrink-0 place-items-center rounded-xl border transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 motion-reduce:transition-none min-[761px]:size-[clamp(34px,7dvh,60px)] min-[761px]:rounded-[18px] ${iconStyles[index % iconStyles.length]}`}
        aria-hidden="true"
      >
        <Icon size={23} strokeWidth={1.8} className="min-[761px]:hidden" />
        <Icon
          size={27}
          strokeWidth={1.8}
          className="hidden min-[761px]:block"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3
          className="m-0 line-clamp-1 text-[clamp(11px,1.6dvh,14px)] leading-tight font-bold text-foreground min-[761px]:text-[clamp(11px,1.8dvh,18px)]"
          id={`system-title-${system.id}`}
        >
          {system.title}
        </h3>

        <p className="mt-1 hidden text-[clamp(8px,1.25dvh,13px)] leading-[1.6] text-muted min-[761px]:block">
          {system.description}
        </p>
      </div>
    </>
  );

  return (
    <article
      className={`${cardClassName} ${hasLink ? "cursor-pointer" : ""} ${isComingSoon ? "theme-link-card--coming-soon" : ""}`}
      aria-labelledby={`system-title-${system.id}`}
    >
      {hasLink ? (
        <a
          href={system.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`ورود به ${system.title} در زبانه جدید`}
          className="flex min-h-0 min-w-0 flex-1 flex-nowrap items-center gap-[clamp(6px,0.8dvh,8px)] text-start no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus min-[761px]:gap-[clamp(8px,1.1dvh,24px)]"
        >
          {content}
        </a>
      ) : (
        <div className="flex min-h-0 min-w-0 flex-1 flex-nowrap items-center gap-[clamp(6px,0.8dvh,8px)] min-[761px]:gap-[clamp(8px,1.1dvh,24px)]">
          {content}
        </div>
      )}

      <div className="flex shrink-0 items-center justify-end">
        {isComingSoon ? (
          <span className="theme-link-card-status" role="status">
            <Clock3 size={13} strokeWidth={1.9} aria-hidden="true" />
            <span>به‌زودی</span>
          </span>
        ) : (
        <a
          href={`#system-intro-${system.id}`}
          aria-label={`رفتن به معرفی ${system.title}`}
          title={`معرفی ${system.title}`}
          className="theme-link-card-action grid size-8 shrink-0 place-items-center rounded-full border border-border bg-white/70 text-brand transition-all duration-300 hover:border-brand/20 hover:bg-brand-soft hover:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus min-[761px]:size-[clamp(30px,4.5dvh,36px)]"
        >
          <MoveDown size={15} aria-hidden="true" />
        </a>
        )}
      </div>
    </article>
  );
}
