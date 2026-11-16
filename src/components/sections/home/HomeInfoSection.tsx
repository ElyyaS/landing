import { Handshake, MessageCircle } from "lucide-react";

type HomeInfoSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  status: string;
};

export function HomeInfoSection({
  id,
  eyebrow,
  title,
  description,
  status,
}: HomeInfoSectionProps) {
  const headingId = id + "-heading";
  const isCooperation = id === "cooperation";
  const SectionIcon = isCooperation ? Handshake : MessageCircle;

  return (
    <section
      id={id}
      data-scroll-section
      className={`home-info-section ${isCooperation ? "home-info-section--cooperation" : "home-info-section--contact"}`}
      dir="rtl"
      aria-labelledby={headingId}
    >
      <div className="home-info-inner">
        <div className="home-info-copy">
          <span className="home-section-eyebrow">
            <span aria-hidden="true" />
            {eyebrow}
          </span>
          <h2 id={headingId}>{title}</h2>
          <p>{description}</p>

          <div className="home-info-status" aria-label={status}>
            <span />
            <strong>{status}</strong>
          </div>
        </div>

        <div className="home-info-visual" aria-hidden="true">
          <div className="home-info-orbit" />
          <div className="home-info-core">
            <SectionIcon size={52} strokeWidth={1.45} />
          </div>
        </div>
      </div>
    </section>
  );
}
