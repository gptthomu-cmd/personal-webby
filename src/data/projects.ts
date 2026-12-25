import { Project, ProjectCategory, ProjectStatus } from "@/types/content";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "AI & Automation",
  "Business Systems",
  "Personal Technology",
  "Digital Products",
  "Creator Projects",
  "Infrastructure",
  "Experiments",
  "Research",
  "Future Ventures",
];

export const PROJECT_STATUSES: ProjectStatus[] = [
  "Planning",
  "Research",
  "Building",
  "Testing",
  "Active",
  "Completed",
  "Experimental",
  "On Hold",
];

export const PROJECTS: Project[] = [
  {
    slug: "thomu-life-os",
    name: "THOMU Life OS",
    tagline: "Unified personal operating system for goals, habits, execution, and clarity.",
    description:
      "A structured personal operating system designed to unify daily execution, long-term objectives, project tracking, and personal reflection into one cohesive architecture.",
    category: "Personal Technology",
    status: "Building",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "AI Orchestration", "Automation"],
    objectives: [
      "Centralize personal planning, habits, and strategic reviews",
      "Connect daily actions directly to long-term goals",
      "Integrate seamlessly with THOMU Second Brain and AI workflows",
    ],
    features: [
      "Modular life domains and goal hierarchy",
      "Daily and weekly execution cadence",
      "AI-assisted synthesis and priority alignment",
    ],
    timeline: "Ongoing Core System",
    links: [{ label: "View Now Page", url: "/now" }],
    featured: true,
    accent: "cyan",
    visualPattern: "orbital",
  },
  {
    slug: "thomu-ai-cfo",
    name: "THOMU AI CFO",
    tagline: "Intelligent financial clarity, cash-flow modeling, and decision support.",
    description:
      "An AI-assisted financial intelligence system built to structure personal and entrepreneurial financial tracking, scenario modeling, and capital allocation insights.",
    category: "AI & Automation",
    status: "Research",
    technologies: ["AI Agents", "Structured Data", "Python", "TypeScript", "Local AI"],
    objectives: [
      "Bring structured visibility to budgets, reserves, and capital allocation",
      "Model scenarios before committing resources to new ventures",
      "Keep sensitive financial data private and self-controlled",
    ],
    features: [
      "Private local-first financial ledger architecture",
      "Scenario simulation and runway analysis",
      "Automated categorization and periodic summaries",
    ],
    timeline: "Architecture & Research Phase",
    links: [],
    featured: true,
    accent: "gold",
    visualPattern: "prism",
  },
  {
    slug: "apex-creator-os",
    name: "Apex Creator OS",
    tagline: "End-to-end production system for video editing, ideation, and publishing.",
    description:
      "A dedicated creator workflow system engineered to manage content pipelines—from raw concepts and scripts to video editing assets, thumbnails, and multi-platform distribution.",
    category: "Creator Projects",
    status: "Building",
    technologies: ["Workflow Automation", "Content Systems", "AI Scripting", "Digital Assets"],
    objectives: [
      "Eliminate friction between creative ideation and final edit",
      "Standardize asset organization for video and brand storytelling",
      "Build repeatable publishing pipelines across platforms",
    ],
    features: [
      "Idea-to-publish production board",
      "Reusable editing presets and visual asset library",
      "AI-assisted research and hook structuring",
    ],
    timeline: "Active Development",
    links: [{ label: "Creator Portfolio", url: "/creator" }],
    featured: true,
    accent: "teal",
    visualPattern: "waves",
  },
  {
    slug: "my-ai-os",
    name: "My_AI_OS",
    tagline: "Personal AI orchestration layer connecting agents, models, and tools.",
    description:
      "A personal AI orchestration environment designed to coordinate specialized AI agents, local models, and toolchains under one unified command layer.",
    category: "AI & Automation",
    status: "Experimental",
    technologies: ["AI Orchestration", "LLM Routing", "Local AI", "APIs", "Self-Hosted"],
    objectives: [
      "Orchestrate multi-step tasks across specialized AI models",
      "Balance cloud intelligence with private local AI execution",
      "Create reusable agent workflows for research, coding, and operations",
    ],
    features: [
      "Context-aware agent routing",
      "Modular tool and memory connectors",
      "Privacy-first local inference support",
    ],
    timeline: "Continuous Iteration",
    links: [{ label: "Technology & AI", url: "/technology" }],
    featured: true,
    accent: "cyan",
    visualPattern: "nodes",
  },
  {
    slug: "thomu-second-brain",
    name: "THOMU Second Brain",
    tagline: "Structured knowledge architecture for ideas, research, and synthesis.",
    description:
      "A living digital knowledge base built to capture insights, technical notes, business research, and creative references so nothing valuable is lost.",
    category: "Personal Technology",
    status: "Active",
    technologies: ["Knowledge Graphs", "Markdown", "Semantic Search", "AI Retrieval"],
    objectives: [
      "Capture and connect ideas across entrepreneurship, tech, and design",
      "Enable fast retrieval and synthesis when starting new projects",
      "Serve as the memory backbone for future AI assistants",
    ],
    features: [
      "Cross-linked topic taxonomy",
      "Rapid capture inbox and distillation workflow",
      "Future-ready RAG integration",
    ],
    timeline: "Active Daily System",
    links: [{ label: "Ideas Lab", url: "/ideas" }],
    featured: false,
    accent: "teal",
    visualPattern: "matrix",
  },
  {
    slug: "thomu-ai-automation-ecosystem",
    name: "THOMU AI Automation Ecosystem",
    tagline: "Automated pipelines connecting digital tools, triggers, and intelligent agents.",
    description:
      "A network of self-hosted and cloud automation workflows that reduce repetitive manual work across personal systems, content pipelines, and digital operations.",
    category: "Infrastructure",
    status: "Building",
    technologies: ["Self-Hosted", "Ubuntu Server", "Webhooks", "AI Agents", "APIs"],
    objectives: [
      "Automate recurring operational and research workflows",
      "Maintain full ownership on self-hosted Ubuntu infrastructure",
      "Build reliable, observable background pipelines",
    ],
    features: [
      "Event-driven webhook orchestration",
      "AI-powered summarization and routing",
      "Modular service connectors",
    ],
    timeline: "Ongoing Infrastructure",
    links: [],
    featured: false,
    accent: "cyan",
    visualPattern: "grid",
  },
  {
    slug: "thomu-lab",
    name: "THOMU LAB",
    tagline: "Experimental sandbox for emerging tech, 3D printing, and rapid prototypes.",
    description:
      "An innovation playground dedicated to testing emerging AI tools, hardware concepts, 3D printing iterations, and experimental digital products.",
    category: "Experiments",
    status: "Experimental",
    technologies: ["Rapid Prototyping", "3D Printing", "AI Tools", "Web Experiments"],
    objectives: [
      "Explore new technologies hands-on before committing to full builds",
      "Bridge digital software experiments with physical 3D-printed prototypes",
      "Document learnings and unexpected discoveries",
    ],
    features: [
      "Rapid concept validation sprints",
      "Hardware and 3D fabrication experiments",
      "Open-ended R&D archive",
    ],
    timeline: "Continuous R&D",
    links: [{ label: "My World", url: "/my-world" }],
    featured: false,
    accent: "gold",
    visualPattern: "prism",
  },
  {
    slug: "nkt-group-os",
    name: "NKT Group OS",
    tagline: "Digital modernization and operational system vision for NKT Group.",
    description:
      "A strategic digital systems initiative focused on modernizing workflows, visibility, and technology integration across Nedumpurath Group / NKT Group activities.",
    category: "Business Systems",
    status: "Planning",
    technologies: ["System Architecture", "Business Systems", "Automation", "Web Platforms"],
    objectives: [
      "Align business operations with modern digital infrastructure",
      "Improve clarity, coordination, and long-term scalability",
      "Introduce practical technology without unnecessary complexity",
    ],
    features: [
      "Modular venture-level workflow design",
      "Clean separation of public presence and internal systems",
      "Scalable foundation for future digital tools",
    ],
    timeline: "Strategic Planning",
    links: [{ label: "Business & Ventures", url: "/ventures" }],
    featured: false,
    accent: "gold",
    visualPattern: "grid",
  },
  {
    slug: "thomu-digital-ecosystem",
    name: "THOMU Digital Ecosystem",
    tagline: "The interconnected architecture uniting brand, systems, and future platforms.",
    description:
      "The overarching digital headquarters and integration blueprint connecting THOMU's public presence, personal operating systems, creator pipelines, and self-hosted services.",
    category: "Digital Products",
    status: "Building",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Self-Hosted Services", "API Design"],
    objectives: [
      "Establish a cohesive, scalable digital headquarters at THOMU",
      "Connect public-facing identity with private modular systems",
      "Support long-term expansion without full rebuilds",
    ],
    features: [
      "Modular content and portfolio architecture",
      "Privacy-preserving boundary between public and private systems",
      "Future-ready API and AI assistant integration points",
    ],
    timeline: "Active Flagship Build",
    links: [
      { label: "About THOMU", url: "/about" },
      { label: "GitHub Repository", url: "https://github.com/gptthomu-cmd/personal-webby", external: true },
    ],
    featured: true,
    accent: "cyan",
    visualPattern: "orbital",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
