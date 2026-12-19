import type { MetadataRoute } from "next";

const BASE = "https://a-pmedia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/sprint", priority: 0.9 },
    { path: "/about", priority: 0.7 },
    { path: "/partner", priority: 0.5 },
    { path: "/free-guide", priority: 0.5 },
    { path: "/privacy", priority: 0.2 },
    { path: "/algemene-voorwaarden", priority: 0.2 },
  ];
  return pages.map(({ path, priority }) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
