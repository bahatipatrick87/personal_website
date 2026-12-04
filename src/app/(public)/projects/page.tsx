import type { Metadata } from "next";
import { PROJECTS } from "@/lib/profile";
import { PageHero } from "@/components/section-card";
import { GitHubIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Patrick Bahati in federated learning, computational neuroscience, big data engineering, deep learning, AI automation, and web development.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Portfolio"
        title="Projects"
        subtitle="Selected work in federated learning, computational neuroscience, big data, deep learning, AI automation, and analytics."
      />

      <div className="projects-grid animate-fade-up delay-100">
        {PROJECTS.map((proj) => (
          <article key={proj.name} className="card" style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ marginBottom: "12px" }}>
              <span className="tag">{proj.tag}</span>
              <h2 style={{ fontSize: "1.1rem", fontWeight: 700, margin: 0, color: "var(--text-main)" }}>{proj.name}</h2>
            </div>

            <div className="tag-row" style={{ marginBottom: "16px" }}>
              {proj.tech.map((t) => (
                <span key={t} className="skill-tag">
                  {t}
                </span>
              ))}
            </div>

            <ul className="bullet-list" style={{ flex: 1 }}>
              {proj.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            {proj.link && (
              <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-link" style={{ marginTop: "18px" }}>
                <GitHubIcon size={14} /> View on GitHub
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
