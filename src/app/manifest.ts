import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "George S. Thomas — Nedumpurath Group & Systems Builder",
    short_name: "George S. Thomas",
    description:
      "Managing Director at Nedumpurath Group in Thodupuzha, Kerala. EV charging infrastructure, self-hosted AI systems, and digital craft.",
    start_url: "/",
    display: "standalone",
    background_color: "#050507",
    theme_color: "#050507",
  };
}
