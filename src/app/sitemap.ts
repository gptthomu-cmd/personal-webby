import type { MetadataRoute } from "next";
import { SITE_LINKS } from "@/data/site-content";
import { PROJECTS } from "@/data/projects";
import { ARTICLES } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_LINKS.canonicalDomain;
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
    "/resources",
    "/contact",
    "/privacy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const articleRoutes = ARTICLES.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
