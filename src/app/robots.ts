import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/search"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
