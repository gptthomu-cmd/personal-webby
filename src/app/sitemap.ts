import type { MetadataRoute } from "next";
import { SITE_LINKS } from "@/data/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_LINKS.canonicalDomain;
  const lastModified = new Date("2026-12-25T00:00:00Z");

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
