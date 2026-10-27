import { Sparkles } from "lucide-react";
export function BrandHeader() {
  return (
    <div className="brand-header">
      <div className="brand-symbol" aria-label="جایگاه موقت نشان مجموعه">
        <Sparkles size={25} strokeWidth={1.6} />
      </div>
      <div>
        <strong className="brand-name">مجموعه بعثت</strong>
        <span className="brand-caption">درگاه یکپارچه سامانه‌ها</span>
      </div>
    </div>
  );
}
