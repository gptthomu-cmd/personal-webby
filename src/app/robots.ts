import type { MetadataRoute } from "next";
import { SITE_LINKS } from "@/data/site-content";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || SITE_LINKS.canonicalDomain
  ).replace(/\/$/, "");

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
