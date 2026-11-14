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

  return (
    <section
      id={id}
      data-scroll-section
      className="home-info-section"
      dir="rtl"
      aria-labelledby={headingId}
    >
      <div className="home-info-copy">
        <span className="home-section-eyebrow">{eyebrow}</span>
        <h2 id={headingId}>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="home-info-status" aria-label={status}>
        <span />
        <strong>{status}</strong>
      </div>
    </section>
  );
}
