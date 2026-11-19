import { ArrowUpLeft, ExternalLink, Sparkles, Star } from "lucide-react";
import type { CSSProperties } from "react";
import Image from "next/image";
import type { PortalSystem } from "@/types/system";
import "./systems-introduction.css";

const presentations = {
  administrative: {
    accent: "#4169e1",
    category: "ارتباط با مجموعه",
    label: "اطلاع‌رسانی و خدمات",
    kind: "portal",
    previewImage: "/images/besat.webp",
  },
  finance: {
    accent: "#079669",
    category: "ابزارهای آموزشی",
    label: "ابزارهای شما، یک‌جا",
    kind: "tools",
    previewImage: "/images/darsafzar.webp",
  },
  education: {
    accent: "#8b4cdb",
    category: "یادگیری و آموزش",
    label: "مسیر یادگیری شما",
    kind: "courses",
    previewImage: "/images/lms.webp",
  },
  support: {
    accent: "#d98216",
    category: "رسانه و محتوا",
    label: "دنیایی از محتوا",
    kind: "media",
  },
  personnel: {
    accent: "#db4967",
    category: "ارزیابی و عملکرد",
    label: "نگاهی به مسیر پیشرفت",
    kind: "report",
  },
  security: {
    accent: "#168a9b",
    category: "دیدگاه و مشارکت",
    label: "دیدگاه شما ارزشمند است",
    kind: "feedback",
  },
} as const;

type Presentation = (typeof presentations)[keyof typeof presentations];
type SystemIntroductionCardProps = { system: PortalSystem };

function SystemPreviewImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="si-browser-image">
      <Image
        src={src}
        alt={alt}
        width={1280}
        height={725}
        sizes="(max-width: 700px) 76vw, 330px"
        className="object-cover object-top"
      />
    </div>
  );
}

function PreviewContent({ kind }: { kind: Presentation["kind"] }) {
  switch (kind) {
    case "portal":
      return (
        <div className="si-portal-preview">
          <div className="si-preview-banner">
            <span />
            <span />
            <span />
          </div>
          <div className="si-preview-columns">
            {[0, 1, 2].map((item) => (
              <div key={item}>
                <i />
                <span />
                <span />
              </div>
            ))}
          </div>
        </div>
      );
    case "tools":
      return (
        <div className="si-tools-preview">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div key={item}>
              <span>{["Aa", "+", "◇", "≡", "▦", "↗"][item]}</span>
              <i />
            </div>
          ))}
        </div>
      );
    case "courses":
      return (
        <div className="si-courses-preview">
          {[0, 1, 2].map((item) => (
            <div key={item}>
              <span className="si-course-cover" />
              <div>
                <i />
                <i />
                <span
                  className="si-course-progress"
                  style={
                    { "--progress": `${[72, 46, 88][item]}%` } as CSSProperties
                  }
                />
              </div>
              <span className="si-course-arrow">↗</span>
            </div>
          ))}
        </div>
      );
    case "media":
      return (
        <div className="si-media-preview">
          <div className="si-video">
            <span className="si-play" />
            <i />
            <i />
          </div>
          <div className="si-media-caption">
            <i />
            <i />
          </div>
        </div>
      );
    case "report":
      return (
        <div className="si-report-preview">
          <div className="si-chart-heading">
            <i />
            <span>↗</span>
          </div>
          <div className="si-chart">
            {[36, 57, 46, 72, 62, 88, 78].map((height, index) => (
              <span key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="si-chart-labels">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      );
    case "feedback":
      return (
        <div className="si-feedback-preview">
          <div className="si-feedback-stars">
            {[0, 1, 2, 3, 4].map((item) => (
              <Star key={item} size={21} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <div className="si-feedback-message">
            <i />
            <i />
            <i />
          </div>
          <div className="si-feedback-options">
            <span />
            <span />
            <span />
          </div>
        </div>
      );
  }
}

function ComingSoonArtwork() {
  return (
    <div className="si-coming-soon-art">
      <div className="si-coming-soon-minimal" aria-hidden="true">
        <span className="si-coming-soon-minimal-ring si-coming-soon-minimal-ring-one" />
        <span className="si-coming-soon-minimal-ring si-coming-soon-minimal-ring-two" />
        <span className="si-coming-soon-minimal-orb" />
        <div className="si-coming-soon-minimal-word">به‌زودی</div>
        <span className="si-coming-soon-minimal-spark si-coming-soon-minimal-spark-one" />
        <span className="si-coming-soon-minimal-spark si-coming-soon-minimal-spark-two" />
      </div>
    </div>
  );
}

function SystemArtwork({
  system,
  presentation,
  isComingSoon,
}: {
  system: PortalSystem;
  presentation: Presentation;
  isComingSoon: boolean;
}) {
  const Icon = system.icon;
  const previewImage =
    "previewImage" in presentation ? presentation.previewImage : undefined;

  return (
    <div className="si-artwork" aria-hidden={isComingSoon || !previewImage ? true : undefined}>
      {isComingSoon ? (
        <ComingSoonArtwork />
      ) : (
        <>
      <div className="si-art-grid" />
      <span className="si-art-orbit si-art-orbit-outer" />
      <span className="si-art-orbit si-art-orbit-inner" />
      <div className="si-browser">
        <div className="si-browser-toolbar">
          <span className="si-browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="si-browser-address">
            <span /> besat / systems
          </span>
          <ExternalLink size={11} />
        </div>
        <div
          className={
            "si-browser-body" + (previewImage ? " si-browser-body-image" : "")
          }
        >
          {previewImage ? (
            <SystemPreviewImage
              src={previewImage}
              alt={"پیش‌نمایش " + system.title}
            />
          ) : (
            <>
              <div className="si-browser-heading">
                <span className="si-browser-logo">
                  <Icon size={18} strokeWidth={1.6} />
                </span>
                <div>
                  <span>{presentation.label}</span>
                  <i />
                </div>
                <span className="si-browser-avatar" />
              </div>
              <PreviewContent kind={presentation.kind} />
            </>
          )}
        </div>
      </div>
      <div className="si-floating-icon">
        <Icon size={31} strokeWidth={1.45} />
        <span className="si-icon-spark">
          <Sparkles size={12} />
        </span>
      </div>
        </>
      )}
    </div>
  );
}

export function SystemIntroductionCard({
  system,
}: SystemIntroductionCardProps) {
  const presentation =
    presentations[system.id as keyof typeof presentations] ??
    presentations.administrative;
  const isComingSoon = system.status === "coming-soon";
  const hasLink = !isComingSoon && Boolean(system.href && system.href !== "#");

  return (
    <article
      id={`system-intro-${system.id}`}
      aria-labelledby={`system-intro-title-${system.id}`}
      dir="rtl"
      className={`si-card${isComingSoon ? " si-card--coming-soon" : ""}`}
      style={{ "--si-accent": presentation.accent } as CSSProperties}
    >
      <div className="si-card-copy">
        <div className="si-card-eyebrow">
          <span className="si-category">
            <span />
            {presentation.category}
          </span>
        </div>
        <div className="si-card-description">
          <h3 id={`system-intro-title-${system.id}`}>{system.title}</h3>
          <p>{system.description}</p>
        </div>
        {!isComingSoon && (
          <div className="si-card-footer">
            <a
              href={hasLink ? system.href : "#systems-introduction"}
              target={hasLink ? "_blank" : undefined}
              rel={hasLink ? "noopener noreferrer" : undefined}
              aria-label={
                hasLink
                  ? `ورود به ${system.title} در زبانه جدید`
                  : "بازگشت به ابتدای معرفی سامانه‌ها"
              }
              className="si-card-action"
            >
              {hasLink ? "ورود به سامانه" : "بازگشت به بالا"}
              <span>
                <ArrowUpLeft size={18} strokeWidth={1.7} />
              </span>
            </a>
          </div>
        )}
      </div>
      <SystemArtwork
        system={system}
        presentation={presentation}
        isComingSoon={isComingSoon}
      />
    </article>
  );
}
