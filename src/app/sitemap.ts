import type { MetadataRoute } from "next";
import { SITE_LINKS } from "@/data/site-content";
import { PROJECTS } from "@/data/projects";
import { ARTICLES } from "@/data/insights";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl(SITE_LINKS.canonicalDomain);
  const lastModified = new Date("2026-12-26T00:00:00Z");

  const staticRoutes = [
    "",
    "/about",
    "/identity",
    "/legacy",
    "/universe",
    "/my-world",
    "/projects",
    "/ventures",
    "/lab",
    "/ai-ecosystem",
    "/technology",
    "/creator",
    "/gaming",
    "/investing",
    "/ideas",
    "/journal",
    "/insights",
    "/media",
    "/journey",
    "/timeline",
    "/learning",
    "/now",
    "/links",
    "/resources",
    "/contact",
    "/privacy",
  ].map((route) => {
    const url = `${baseUrl}${route}`;
    return {
      url,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
      alternates: {
        languages: {
          en: url,
          ml: url,
        },
      },
    };
  });

  const projectRoutes = PROJECTS.map((project) => {
    const url = `${baseUrl}/projects/${project.slug}`;
    return {
      url,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: { en: url, ml: url },
      },
    };
  });

  const articleRoutes = ARTICLES.map((article) => {
    const url = `${baseUrl}/insights/${article.slug}`;
    return {
      url,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: { en: url, ml: url },
      },
    };
  });

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
