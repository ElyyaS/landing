import { iconStyles } from "@/components/links/LinkCard";
import { portalSystems } from "@/data/systems";

export function SystemsIntroductions() {
  return (
    <section
      className="mx-auto mt-[clamp(56px,8vw,96px)] w-full max-w-[1000px] scroll-mt-7"
      aria-labelledby="systems-introductions-heading"
    >
      <div className="flex items-center gap-[9px] text-xs font-semibold text-[#198e87]">
        <span className="h-0.5 w-[19px] shrink-0 bg-[#1dada2]" />
        راهنمای استفاده
      </div>

      <h2 className="mt-3" id="systems-introductions-heading">
        آشنایی با <em className="not-italic text-[#159e93]">سامانه‌ها</em>
      </h2>

      <p className="mb-[31px] text-[13px] leading-8 text-[#7a8b90]">
        با امکانات و کاربرد هر سامانه بیشتر آشنا شوید.
      </p>

      <div className="mt-[22px] grid grid-cols-1 gap-3 min-[761px]:mt-7 min-[761px]:gap-4">
        {portalSystems.map((system, index) => {
          const Icon = system.icon;
          const hasLink = Boolean(system.href && system.href !== "#");

          return (
            <article
              key={system.id}
              id={`system-intro-${system.id}`}
              className="flex min-w-0 scroll-mt-7 items-start gap-3.5 rounded-[17px] border border-[rgba(120,150,170,0.18)] bg-white p-[18px] motion-reduce:animate-none min-[761px]:gap-5 min-[761px]:rounded-[22px] min-[761px]:p-[clamp(20px,3vw,30px)]"
            >
              <div
                className={`grid size-[46px] shrink-0 place-items-center rounded-[15px] border min-[761px]:size-[60px] min-[761px]:rounded-[18px] ${iconStyles[index % 6]}`}
                aria-hidden="true"
              >
                <Icon size={27} strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold text-[#77858b]">
                  سامانه {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="my-[7px] text-[17px] font-extrabold text-[#172a3a] min-[761px]:text-[19px]">{system.title}</h3>
                <p className="text-sm leading-7 text-[#718096]">{system.description}</p>

                {hasLink && (
                  <a
                    className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-[#4169e1] hover:underline hover:underline-offset-[5px]"
                    href={system.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ورود به سامانه
                    <ArrowUpLeftIcon />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ArrowUpLeftIcon() {
  return <span aria-hidden="true">↖</span>;
}
