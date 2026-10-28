import { Sparkles } from "lucide-react";
export function Header() {
  return (
    <div className="z-[1] flex items-center gap-3.5">
      <div className="grid size-[51px] shrink-0 place-items-center rounded-[15px] border border-[#507583] bg-[#ffffff09] text-[#46d5c8]" aria-label="جایگاه موقت نشان مجموعه">
        <Sparkles size={25} strokeWidth={1.6} />
      </div>
      <div>
        <strong className="block text-xl tracking-[-0.5px]">سامانه‌های مجموعه بعثت</strong>
        <span className="block text-[#8caeb6] text-[10px] tracking-[0.4px]">درگاه یکپارچه سامانه‌ها</span>
      </div>
    </div>
  );
}
