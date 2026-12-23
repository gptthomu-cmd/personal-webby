import { Article } from "@/types/content";

export const ARTICLES: Article[] = [
  {
    slug: "ai-orchestration-over-isolated-tools",
    title: "Why AI Orchestration Matters More Than Isolated Tools",
    excerpt:
      "Moving beyond single-prompt experiments to interconnected systems that combine local AI, structured data, and human intent.",
    category: "AI",
    tags: ["AI Orchestration", "Systems", "Local AI", "Architecture"],
    publishedAt: "2026-12-18",
    readingTime: "4 min read",
    accent: "cyan",
    content: [
      "Most people interact with artificial intelligence one chat window at a time. While that is useful for quick answers, real leverage comes when intelligence is woven into a coherent system.",
      "AI orchestration is about designing the boundaries between models, tools, memory, and human decision-making. Instead of asking one model to do everything, specialized components handle retrieval, reasoning, formatting, and verification.",
      "Inside the THOMU ecosystem, this principle guides how My_AI_OS, THOMU Second Brain, and THOMU Life OS are architected: keeping sensitive context private while routing tasks to the right layer.",
      "The goal is never complexity for its own sake—it is clarity, reliability, and compounding utility over time.",
    ],
  },
  {
    slug: "building-a-digital-headquarters",
    title: "Designing a Digital Headquarters Built for Decades",
    excerpt:
      "Why THOMU was built as a modular digital universe rather than a static resume or generic portfolio template.",
    category: "Systems",
    tags: ["THOMU", "Architecture", "Personal Brand", "Next.js"],
    publishedAt: "2026-12-12",
    readingTime: "3 min read",
    accent: "teal",
    content: [
      "A traditional portfolio freezes a person into a single job title. But builders, entrepreneurs, and creators evolve across domains.",
      "THOMU is structured around clear separation: a fast, public-facing digital headquarters on the outside, and modular private systems on the inside.",
      "By modeling projects, ventures, ideas, learning, and insights as structured schemas, the platform can grow organically—from local data files today to self-hosted integrations tomorrow—without rebuilding the foundation.",
    ],
  },
  {
    slug: "bridging-traditional-business-and-modern-systems",
    title: "Bridging Grounded Business Operations With Modern Technology",
    excerpt:
      "Reflections on applying structured systems thinking to real-world ventures and emerging infrastructure.",
    category: "Entrepreneurship",
    tags: ["Entrepreneurship", "NKT Group", "Operations", "Long-Term"],
    publishedAt: "2026-12-05",
    readingTime: "4 min read",
    accent: "gold",
    content: [
      "Software alone does not build a lasting business, and traditional operations alone can miss the leverage of modern tooling. The real opportunity sits at the bridge between both worlds.",
      "Whether looking at retail operations, commercial real estate, or emerging electric vehicle charging infrastructure, the fundamentals remain constant: trust, reliability, and disciplined execution.",
      "Technology should strengthen those fundamentals—bringing visibility, reducing manual friction, and preparing real-world assets for the next decade.",
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
