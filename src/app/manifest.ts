import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.fullName}`,
    short_name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.heroDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0D0F12",
    theme_color: "#0D0F12",
  };
}
