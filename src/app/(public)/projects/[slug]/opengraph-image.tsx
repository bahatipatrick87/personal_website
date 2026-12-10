import { ogCard, OG_SIZE } from "@/lib/og-card";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";

export const alt = "Project case study by Patrick Bahati";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  return ogCard({
    eyebrow: "Project case study",
    title: cs?.title ?? "Project",
    subtitle: cs ? cs.stats.slice(0, 2).map((s) => `${s.value} ${s.label}`).join(" · ") : "",
  });
}
