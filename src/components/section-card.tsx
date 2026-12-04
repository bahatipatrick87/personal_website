import Link from "next/link";

export function SectionCard({
  title,
  eyebrow,
  children,
  seeMoreHref,
  seeMoreLabel = "See all",
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  seeMoreHref?: string;
  seeMoreLabel?: string;
}) {
  return (
    <section className="card">
      <div className="section-card-head">
        <div>
          {eyebrow && <p className="eyebrow" style={{ marginBottom: "6px" }}>{eyebrow}</p>}
          <h2 className="section-card-title">{title}</h2>
        </div>
        {seeMoreHref && (
          <Link href={seeMoreHref} className="see-more-link">
            {seeMoreLabel} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

/** Hero banner used at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="page-hero animate-fade-up">
      <div style={{ position: "relative", zIndex: 1 }}>
        <p className="eyebrow" style={{ marginBottom: "8px" }}>
          {eyebrow}
        </p>
        <h1 className="page-hero-title">{title}</h1>
        <p className="page-hero-subtitle">{subtitle}</p>
      </div>
    </section>
  );
}

/** Small CV-style row: title + date on one line, organization below. */
export function TimelineRow({
  title,
  period,
  subtitle,
  dotColor,
}: {
  title: string;
  period: string;
  subtitle: string;
  dotColor?: string;
}) {
  return (
    <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
      <div className="timeline-dot" style={dotColor ? { background: dotColor } : undefined} />
      <div style={{ flex: 1 }}>
        <div className="row-between">
          <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text-main)" }}>{title}</span>
          <span className="period-text">{period}</span>
        </div>
        <p className="org-text">{subtitle}</p>
      </div>
    </div>
  );
}
