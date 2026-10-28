import { Sparkles } from "lucide-react";
export function Header() {
  return (
    <div className="header">
      <div className="brand-symbol" aria-label="جایگاه موقت نشان مجموعه">
        <Sparkles size={25} strokeWidth={1.6} />
      </div>
      <div className="bg-red-500">
        <strong className="brand-name">سامانه‌های مجموعه بعثت</strong>
        <span className="brand-caption">درگاه یکپارچه سامانه‌ها</span>
      </div>
    </div>
  );
}
