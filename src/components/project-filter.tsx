"use client";

import { useState } from "react";
import { PROJECT_TOPICS, type Project } from "@/lib/profile";
import { ProjectCard } from "@/components/project-card";

const topicOf = (p: Project) => PROJECT_TOPICS[p.tag] ?? "Other";

/** Topic filter for the projects page. Groups the detailed tags into a few broad topics. */
export function ProjectFilter({ projects }: { projects: Project[] }) {
  const topics = ["All", ...Array.from(new Set(projects.map(topicOf)))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => topicOf(p) === active);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="filter-row" role="group" aria-label="Filter projects by topic">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            className={`filter-chip${active === t ? " active" : ""}`}
            aria-pressed={active === t}
            onClick={() => setActive(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} project{shown.length === 1 ? "" : "s"}
      </p>
      <div className="projects-grid">
        {shown.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </div>
  );
}
