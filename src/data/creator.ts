import { CreatorWork } from "@/types/content";

export const CREATOR_CATEGORIES = [
  "All",
  "Video Editing",
  "Content Creation",
  "Digital Design",
  "Creative Experiments",
  "Visual Storytelling",
  "Personal Branding",
] as const;

export const CREATOR_WORKS: CreatorWork[] = [
  {
    id: "cw-01",
    title: "THOMU Brand Identity & Visual System",
    category: "Personal Branding",
    format: "Design",
    status: "In Progress",
    description:
      "Minimalist dark futuristic visual identity built around precision typography, obsidian surfaces, and cyan-teal-gold accents.",
    tools: ["Design Systems", "Typography", "Web Architecture"],
    aspect: "16:9",
    accent: "cyan",
  },
  {
    id: "cw-02",
    title: "Cinematic Tech & Systems Reel (Placeholder)",
    category: "Video Editing",
    format: "Video",
    status: "Placeholder",
    description:
      "Upcoming short-form and long-form video edit showcasing system architecture, workspace aesthetics, and narrative pacing.",
    tools: ["Post-Production", "Sound Design", "Color Grading"],
    aspect: "16:9",
    accent: "teal",
  },
  {
    id: "cw-03",
    title: "Apex Creator OS — Production Pipeline",
    category: "Content Creation",
    format: "System",
    status: "In Progress",
    description:
      "Structured creative workflow designed to turn raw ideas into edited, published multi-platform stories.",
    tools: ["Workflow Design", "AI Scripting", "Asset Systems"],
    aspect: "1:1",
    accent: "gold",
  },
  {
    id: "cw-04",
    title: "Abstract Geometric Motion Studies (Placeholder)",
    category: "Creative Experiments",
    format: "Concept",
    status: "Placeholder",
    description:
      "Explorations in atmospheric lighting, procedural grids, and restrained motion for digital backdrops.",
    tools: ["Motion Design", "Shaders", "Canvas"],
    aspect: "16:9",
    accent: "cyan",
  },
  {
    id: "cw-05",
    title: "Vertical Narrative Edits (Placeholder)",
    category: "Visual Storytelling",
    format: "Video",
    status: "Placeholder",
    description:
      "Dedicated slot for upcoming Instagram Reels and YouTube Shorts focused on building, AI, and entrepreneurship.",
    tools: ["Vertical Framing", "Rhythm Editing", "Typography"],
    aspect: "9:16",
    accent: "teal",
  },
  {
    id: "cw-06",
    title: "Interface & Dark UI Concepts",
    category: "Digital Design",
    format: "Design",
    status: "In Progress",
    description:
      "Clean, high-contrast interface studies for personal operating systems and AI command dashboards.",
    tools: ["UI Architecture", "Tailwind CSS", "Glassmorphism"],
    aspect: "16:9",
    accent: "gold",
  },
];
