import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
import { CASE_STUDIES } from "@/lib/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const paths = ["", "/about", "/contact", "/experience", "/projects", ...CASE_STUDIES.map((c) => `/projects/${c.slug}`)];

  return paths.map((path) => ({
    url: path === "" ? base : `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}
