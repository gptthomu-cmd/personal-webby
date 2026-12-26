import { SocialLink } from "@/types/content";
import { getSiteUrl } from "@/lib/site-url";

export const SITE_CONFIG = {
  brandName: "THOMU",
  handle: "thomudidnot",
  fullName: "George S. Thomas",
  location: "Kerala, India",
  domain: getSiteUrl(),
  heroHeadline: "Building Ideas. Creating Systems. Shaping the Future.",
  heroSubheadline: "Entrepreneur. Technology Builder. AI Orchestrator. Creator.",
  heroDescription:
    "An ambitious young entrepreneur and technology enthusiast building businesses, digital systems, AI-powered solutions, creative projects, and long-term assets.",
  philosophy: "Dream in mind → Work in silence → Build with purpose → Leave a legacy.",
  philosophySteps: [
    {
      step: "01",
      title: "Dream in mind",
      description:
        "Start with clarity of vision. See the system, the venture, and the long-term shape before a single line or brick is laid.",
    },
    {
      step: "02",
      title: "Work in silence",
      description:
        "Focus deeply on execution, iteration, and craft without chasing noise or premature applause.",
    },
    {
      step: "03",
      title: "Build with purpose",
      description:
        "Every system, product, and venture must solve a real problem, create leverage, or compound into durable value.",
    },
    {
      step: "04",
      title: "Leave a legacy",
      description:
        "Design assets, businesses, and digital ecosystems built to outlast trends and stand the test of time.",
    },
  ],
  roles: [
    "Entrepreneur",
    "Technology Builder",
    "AI Orchestrator",
    "Digital Creator",
    "Video Editor",
    "Business Operator",
    "Investor",
    "Gamer",
    "Technology Enthusiast",
    "Lifelong Learner",
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@george.s.thomas",
    url: "https://www.instagram.com/george.s.thomas/",
    configured: true,
    description: "Visual updates, creative experiments, and behind-the-scenes perspectives.",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "George S. Thomas",
    url: "https://www.linkedin.com/in/george-s-thomas-a64b91405/",
    configured: true,
    description: "Entrepreneurship, ventures, technology architecture, and professional network.",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "Channel Coming Soon",
    url: null,
    configured: false,
    description: "Long-form visual storytelling, system breakdowns, and creator releases.",
  },
  {
    id: "github",
    name: "GitHub",
    handle: "@gptthomu-cmd",
    url: "https://github.com/gptthomu-cmd",
    configured: true,
    description: "Open-source experiments, automation tooling, and system prototypes.",
  },
  {
    id: "x",
    name: "X (Twitter)",
    handle: "@thomudidnot",
    url: "https://x.com/thomudidnot",
    configured: true,
    description: "Short-form notes on AI orchestration, systems thinking, and building.",
  },
];

export const PRIMARY_NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "My World", href: "/my-world" },
  { label: "Projects", href: "/projects" },
  { label: "Ventures", href: "/ventures" },
];

export const EXPLORE_NAV_ITEMS = [
  { label: "THOMU LAB", href: "/lab", description: "Local AI, 3D printing & R&D studio" },
  { label: "AI Ecosystem", href: "/ai-ecosystem", description: "THOMU AI Core & agent architecture" },
  { label: "Technology & AI", href: "/technology", description: "AI orchestration, local AI, and system stack" },
  { label: "Creator Portfolio", href: "/creator", description: "Video editing, visual storytelling, and design" },
  { label: "Journal / Insights", href: "/journal", description: "Essays, notes, and system breakdowns" },
  { label: "Ideas & Innovation", href: "/ideas", description: "Concept laboratory and future experiments" },
  { label: "Timeline", href: "/timeline", description: "Chronological journey and long-term direction" },
  { label: "Now", href: "/now", description: "What I am actively building and learning right now" },
  { label: "Gaming", href: "/gaming", description: "Gaming identity, hardware, and interactive worlds" },
  { label: "Investing", href: "/investing", description: "Financial literacy, markets, and long-term assets" },
  { label: "Learning", href: "/learning", description: "Courses, platforms, and development roadmap" },
  { label: "Resources", href: "/resources", description: "Curated tools, docs, and public references" },
];

export const ALL_NAV_ITEMS = [
  ...PRIMARY_NAV_ITEMS,
  ...EXPLORE_NAV_ITEMS,
  { label: "Contact", href: "/contact", description: "Enquiries, collaborations, and discussions" },
];
