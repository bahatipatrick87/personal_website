import Link from "next/link";
import type { Project } from "@/lib/profile";
import { caseStudySlugFor } from "@/lib/case-studies";
import { ArrowRightIcon, GitHubIcon } from "@/components/icons";

/**
 * Project card. `compact` (home page) shows the plain-language summary;
 * the full version (projects page) lists the detailed bullet points.
 */
export function ProjectCard({ project, compact }: { project: Project; compact?: boolean }) {
  const slug = caseStudySlugFor(project.name);
  return (
    <article className="card project-card">
      <div className="project-card-top">
        <span className="tag">{project.tag}</span>
        {project.metric && (
          <span className="project-metric">
            <strong>{project.metric.value}</strong> {project.metric.label}
          </span>
        )}
      </div>

      <h3 className="project-title">{project.name}</h3>

      {compact ? (
        <p className="project-summary">{project.summary}</p>
      ) : (
        <>
          <p className="project-summary">{project.summary}</p>
          <ul className="bullet-list" style={{ marginTop: "12px" }}>
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </>
      )}

      <div className="project-footer">
        <div className="tag-row">
          {(compact ? project.tech.slice(0, 4) : project.tech).map((t) => (
            <span key={t} className="skill-tag">
              {t}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          {slug && (
            <Link href={`/projects/${slug}`} className="text-link">
              Read the case study <ArrowRightIcon size={14} />
            </Link>
          )}
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link">
              <GitHubIcon size={14} /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
