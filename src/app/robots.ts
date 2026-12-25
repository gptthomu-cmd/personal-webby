import type { MetadataRoute } from "next";
import { SITE_LINKS } from "@/data/site-content";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_LINKS.canonicalDomain;
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
