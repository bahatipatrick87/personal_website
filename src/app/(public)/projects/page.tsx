import type { Metadata } from "next";
import { PROJECTS } from "@/lib/profile";
import { PageHero } from "@/components/section-card";
import { ProjectFilter } from "@/components/project-filter";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Data science projects by Patrick Bahati: fraud detection, image recognition, federated learning, AI assistants, big data pipelines and brain-inspired AI.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Portfolio"
        title="Projects"
        subtitle="What I built, what it does and the results it reached. Filter by topic, and open the code on GitHub where available."
      />
      <div className="animate-fade-up delay-100">
        <ProjectFilter projects={PROJECTS} />
      </div>
    </div>
  );
}
