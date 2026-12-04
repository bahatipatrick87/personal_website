import type { Metadata } from "next";
import { EXPERIENCE } from "@/lib/profile";
import { PageHero, SectionCard } from "@/components/section-card";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Patrick Bahati's professional experience in computational neuroscience research, data analysis, business coaching, and field research.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Career"
        title="Experience"
        subtitle="Roles in research, data science, and business coaching across Italy and Uganda."
      />

      <div className="animate-fade-up delay-100">
        <SectionCard title="Professional Timeline" eyebrow="Roles & responsibilities">
          <ol className="timeline">
            {EXPERIENCE.map((exp) => (
              <li key={exp.role + exp.period} className="timeline-item">
                <div className="timeline-dot" />
                <article className="exp-card hover-exp-card">
                  <header style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "12px" }}>
                    <div className="row-between">
                      <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-main)", margin: 0 }}>
                        {exp.role}
                      </h3>
                      <span className="period-pill">{exp.period}</span>
                    </div>
                    <p className="org-text" style={{ fontSize: "0.82rem" }}>
                      {exp.org}
                      <span style={{ color: "var(--text-muted)", textTransform: "none", letterSpacing: 0 }}>
                        {" "}
                        · {exp.location}
                      </span>
                    </p>
                  </header>
                  <ul className="bullet-list">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </SectionCard>
      </div>
    </div>
  );
}
