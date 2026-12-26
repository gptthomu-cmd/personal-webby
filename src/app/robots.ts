import type { MetadataRoute } from "next";
import { SITE_LINKS } from "@/data/site-content";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || SITE_LINKS.canonicalDomain
  ).replace(/\/$/, "");

  const disallow = ["/api/", "/admin/", "/search"];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: "Googlebot", allow: "/", disallow },
      { userAgent: "OAI-SearchBot", allow: "/", disallow },
      { userAgent: "PerplexityBot", allow: "/", disallow },
      { userAgent: "Claude-SearchBot", allow: "/", disallow },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
