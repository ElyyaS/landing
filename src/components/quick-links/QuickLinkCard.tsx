
import {
  ArrowUpLeft,
  LockKeyhole,
} from "lucide-react";
import type { PortalSystem } from "@/types/system";

type QuickLinkCardProps = {
  system: PortalSystem;
  index: number;
};

export function QuickLinkCard({ system, index }: QuickLinkCardProps) {
  const Icon = system.icon;

  const content = (
    <>
      <div className="card-top">
        <span className="card-icon">
          <Icon size={23} strokeWidth={1.7} />
        </span>
        <span className="card-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div>
        <h3>{system.title}</h3>
        <p>{system.description}</p>
      </div>

      <span className="card-bottom">
        {system.href && system.href !== "#" ? "ورود به سامانه" : "به‌زودی"}
        {system.href && system.href !== "#" ? (
          <ArrowUpLeft size={17} />
        ) : (
          <LockKeyhole size={14} />
        )}
      </span>
    </>
  );

  if (!system.href || system.href === "#") {
    return (
      <div
        className="system-card disabled"
        aria-label={`${system.title}، لینک هنوز ثبت نشده است`}
      >
        {content}
      </div>
    );
  }

  return (
    <a
      className="system-card enabled"
      href={system.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`ورود به ${system.title} (باز شدن در زبانه جدید)`}
    >
      {content}
    </a>
  );
}
