import { portalSystems } from "@/data/systems";

export function SystemsIntroductions() {
  return (
    <section
      className="systems-introductions"
      aria-labelledby="systems-introductions-heading"
    >
      <div className="section-kicker">
        <span />
        راهنمای استفاده
      </div>

      <h2 id="systems-introductions-heading">
        آشنایی با <em>سامانه‌ها</em>
      </h2>

      <p className="section-description">
        با امکانات و کاربرد هر سامانه بیشتر آشنا شوید.
      </p>

      <div className="systems-introduction-list">
        {portalSystems.map((system, index) => {
          const Icon = system.icon;
          const hasLink = Boolean(system.href && system.href !== "#");

          return (
            <article
              key={system.id}
              id={`system-intro-${system.id}`}
              className="system-introduction"
            >
              <div
                className={`system-card-icon system-card-icon--${index % 6}`}
                aria-hidden="true"
              >
                <Icon size={27} strokeWidth={1.8} />
              </div>

              <div className="system-introduction-content">
                <span className="system-introduction-number">
                  سامانه {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{system.title}</h3>
                <p>{system.description}</p>

                {hasLink && (
                  <a
                    className="system-introduction-link"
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
