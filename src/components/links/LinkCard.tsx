import { ArrowUpLeft, MoveDown } from "lucide-react";
import type { PortalSystem } from "@/types/system";

type QuickLinkCardProps = {
  system: PortalSystem;
  index: number;
};

export function QuickLinkCard({ system, index }: QuickLinkCardProps) {
  const Icon = system.icon;
  const hasLink = Boolean(system.href && system.href !== "#");

  return (
    <article
      className="system-card"
      aria-labelledby={`system-title-${system.id}`}
    >
      <div
        className={`system-card-icon system-card-icon--${index % 6}`}
        aria-hidden="true"
      >
        <Icon size={27} strokeWidth={1.8} />
      </div>

      <div className="system-card-content">
        <div className="system-card-heading">
          <span className="system-card-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <h3 id={`system-title-${system.id}`}>{system.title}</h3>
        </div>

        <p>{system.description}</p>
      </div>

      <div className="system-card-actions">
        {hasLink && (
          <a
            className="system-action system-action-primary"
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
          className="system-action system-action-secondary"
          href={`#system-intro-${system.id}`}
          aria-label={`معرفی ${system.title}`}
        >
          <MoveDown size={15} />
        </a>
      </div>
    </article>
  );
}
