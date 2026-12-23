import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { ARTICLES } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");
  const lastModified = new Date("2026-12-23T00:00:00Z");

  const staticRoutes = [
    "",
    "/about",
    "/my-world",
    "/projects",
    "/ventures",
    "/technology",
    "/creator",
    "/gaming",
    "/investing",
    "/ideas",
    "/journey",
    "/learning",
    "/now",
    "/insights",
    "/resources",
    "/contact",
    "/privacy",
    "/search",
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
