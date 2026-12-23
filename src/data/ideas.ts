import { IdeaItem } from "@/types/content";

export const IDEAS: IdeaItem[] = [
  {
    id: "idea-01",
    title: "Unified Personal AI Command Layer",
    description:
      "A single private interface that routes tasks between local models and cloud reasoning engines based on sensitivity and complexity.",
    category: "AI Systems",
    date: "2026",
    status: "Prototyping",
    potentialImpact: "Reduces context-switching and keeps sensitive personal/business data local.",
    notes: [
      "Separate public web interfaces from private orchestration backends.",
      "Use structured schemas so outputs feed directly into Second Brain and Life OS.",
    ],
    accent: "cyan",
  },
  {
    id: "idea-02",
    title: "Smart EV Charging Experience Layer",
    description:
      "Exploring clean digital touchpoints and uptime visibility concepts to complement physical EV charging infrastructure at NKT Charge Hub.",
    category: "Ventures",
    date: "2026",
    status: "Exploring",
    potentialImpact: "Improves driver trust and operational transparency for emerging EV hubs.",
    notes: [
      "Focus on reliability, clear status indicators, and minimal friction.",
      "Evaluate hardware telemetry standards before building software.",
    ],
    accent: "gold",
  },
  {
    id: "idea-03",
    title: "Creator Asset & Hook Intelligence",
    description:
      "An internal module inside Apex Creator OS that organizes B-roll, sound stems, and narrative structures by theme and pacing.",
    category: "Digital Products",
    date: "2026",
    status: "Validating",
    potentialImpact: "Cuts video editing prep time significantly while raising storytelling consistency.",
    notes: [
      "Tag raw clips with mood, lighting, and movement metadata.",
      "Pair with structured script outlines.",
    ],
    accent: "teal",
  },
  {
    id: "idea-04",
    title: "Self-Hosted Knowledge Synthesis Daemon",
    description:
      "A background automation on Ubuntu that periodically summarizes saved research notes and surfaces forgotten connections.",
    category: "Automation",
    date: "2026",
    status: "Seed",
    potentialImpact: "Turns passive bookmarks and notes into active building blocks for new projects.",
    notes: [
      "Run nightly on local or low-cost inference.",
      "Output weekly synthesis digests into THOMU Second Brain.",
    ],
    accent: "cyan",
  },
  {
    id: "idea-05",
    title: "3D-Printed Modular Desk & Studio Ecosystem",
    description:
      "Designing custom, minimalist 3D-printed cable management, sensor mounts, and modular desk organizers tailored for creator setups.",
    category: "Research",
    date: "2026",
    status: "Seed",
    potentialImpact: "Blends physical industrial design with practical everyday workspace utility.",
    notes: [
      "Start with functional prototypes in THOMU LAB.",
      "Iterate on matte dark finishes and snap-fit tolerances.",
    ],
    accent: "gold",
  },
];
