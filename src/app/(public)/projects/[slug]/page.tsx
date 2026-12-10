import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";
import { BarChart } from "@/components/bar-chart";
import { ArrowRightIcon, GitHubIcon } from "@/components/icons";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: cs.title,
    description: cs.question,
    alternates: { canonical: `/projects/${cs.slug}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const others = CASE_STUDIES.filter((c) => c.slug !== cs.slug);

  return (
    <article className="page-stack case-study">
      <header className="page-hero animate-fade-up">
        <div style={{ position: "relative", zIndex: 1 }}>
          <Link href="/projects" className="back-link">
            <span aria-hidden="true">←</span> All projects
          </Link>
          <p className="eyebrow" style={{ margin: "18px 0 8px" }}>
            Project · {cs.meta}
          </p>
          <h1 className="page-hero-title" style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>
            {cs.title}
          </h1>
          <p className="page-hero-subtitle">{cs.question}</p>
        </div>
      </header>

      <ul className="metric-strip animate-fade-up delay-100" aria-label="Key results">
        {cs.stats.map((s) => (
          <li key={s.label} className="metric-card">
            <span className="metric-value">{s.value}</span>
            <span className="metric-label">{s.label}</span>
          </li>
        ))}
      </ul>

      <div className="case-grid">
        <div className="col-stack">
          <section className="card" aria-labelledby="cs-context">
            <p className="eyebrow">The problem</p>
            <h2 id="cs-context" className="section-card-title" style={{ margin: "6px 0 14px" }}>
              Why it matters
            </h2>
            <div className="prose-block">
              {cs.context.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section className="card" aria-labelledby="cs-steps">
            <p className="eyebrow">The approach</p>
            <h2 id="cs-steps" className="section-card-title" style={{ margin: "6px 0 18px" }}>
              What I did
            </h2>
            <ol className="step-list">
              {cs.steps.map((st, i) => (
                <li key={st.title}>
                  <span className="step-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {cs.chart && (
            <section className="card" aria-labelledby="cs-chart">
              <p className="eyebrow">The results</p>
              <h2 id="cs-chart" className="section-card-title" style={{ margin: "6px 0 18px" }}>
                {cs.chart.title}
              </h2>
              <BarChart {...cs.chart} />
            </section>
          )}
        </div>

        <aside className="col-stack">
          <section className="card" aria-labelledby="cs-findings">
            <p className="eyebrow">Takeaways</p>
            <h2 id="cs-findings" className="section-card-title" style={{ margin: "6px 0 14px" }}>
              What I found
            </h2>
            <ul className="bullet-list">
              {cs.findings.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>

          <section className="card" aria-labelledby="cs-tools">
            <h2 id="cs-tools" className="skill-group-label">
              Tools used
            </h2>
            <div className="tag-row">
              {cs.tools.map((t) => (
                <span key={t} className="skill-tag">
                  {t}
                </span>
              ))}
            </div>
            <a href={cs.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: "20px" }}>
              <GitHubIcon size={16} /> View the code on GitHub
            </a>
          </section>

          <section className="card" aria-labelledby="cs-more">
            <h2 id="cs-more" className="skill-group-label">
              More projects
            </h2>
            <ul className="more-list">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/projects/${o.slug}`}>
                    {o.title} <ArrowRightIcon size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </article>
  );
}
