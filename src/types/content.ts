export type AccentColor = "cyan" | "teal" | "gold";

export type VisibilityLevel = "Public" | "Private" | "Internal" | "Draft" | "Archived";

export interface SocialLink {
  id: string;
  name: string;
  handle: string;
  url: string | null;
  configured: boolean;
  description: string;
}

export type ProjectCategory =
  | "AI & Automation"
  | "Business Systems"
  | "Personal Technology"
  | "Digital Products"
  | "Creator Projects"
  | "Experiments"
  | "Infrastructure"
  | "Research"
  | "Future Ventures";

export type ProjectStatus =
  | "Planning"
  | "Research"
  | "Building"
  | "Testing"
  | "Active"
  | "Completed"
  | "Experimental"
  | "On Hold";

export interface ProjectLink {
  label: string;
  url: string;
  external?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  vision?: string;
  problem?: string;
  architecture?: string;
  challenges?: string[];
  roadmap?: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  technologies: string[];
  objectives: string[];
  features: string[];
  timeline: string;
  links: ProjectLink[];
  featured: boolean;
  accent: AccentColor;
  visualPattern: "grid" | "orbital" | "nodes" | "waves" | "matrix" | "prism";
}

export interface WorldDomain {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  relatedProjectSlugs: string[];
  accent: AccentColor;
  iconName: string;
}

export interface Venture {
  id: string;
  name: string;
  role: string;
  sector: string;
  summary: string;
  focusAreas: string[];
  techIntegration: string;
  status: string;
  accent: AccentColor;
}

export type TechClassification =
  | "Actively using"
  | "Experimenting"
  | "Learning"
  | "Researching"
  | "Interested in";

export interface TechItem {
  name: string;
  domain: string;
  usage: "active" | "exploring";
  classification?: TechClassification;
  description: string;
}

export interface CreatorWork {
  id: string;
  title: string;
  category:
    | "Video Editing"
    | "Content Creation"
    | "Digital Design"
    | "Creative Experiments"
    | "Visual Storytelling"
    | "Personal Branding";
  format: "Video" | "Design" | "System" | "Concept";
  status: "Placeholder" | "In Progress" | "Published";
  description: string;
  tools: string[];
  aspect: "16:9" | "9:16" | "1:1";
  accent: AccentColor;
}

export interface IdeaItem {
  id: string;
  title: string;
  description: string;
  category: "AI Systems" | "Ventures" | "Digital Products" | "Automation" | "Research";
  date: string;
  status: "Seed" | "Exploring" | "Validating" | "Prototyping" | "Archived";
  potentialImpact: string;
  resourcesRequired?: string[];
  nextSteps?: string[];
  notes: string[];
  accent: AccentColor;
}

export interface MilestoneItem {
  id: string;
  period: string;
  title: string;
  category: "Identity" | "Ventures" | "Technology" | "Creative" | "Future Goal";
  description: string;
  verified: boolean;
  accent: AccentColor;
}

export interface NowData {
  lastUpdated: string;
  location: string;
  headline: string;
  summary: string;
  currentFocus: { title: string; detail: string; accent: AccentColor }[];
  activeProjectSlugs: string[];
  currentInterests: string[];
  exploringTech: string[];
  learningPriorities: string[];
  futureObjectives: string[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category:
    | "Technology"
    | "AI"
    | "Entrepreneurship"
    | "Business"
    | "Finance"
    | "Creativity"
    | "Systems";
  tags: string[];
  publishedAt: string;
  readingTime: string;
  accent: AccentColor;
  content: string[];
}

export interface ResourceItem {
  id: string;
  title: string;
  url: string;
  category:
    | "AI Tools"
    | "Learning"
    | "Open Source"
    | "Web & Systems"
    | "Productivity";
  description: string;
  notes?: string;
}

export interface LearningPlatform {
  name: string;
  focus: string;
  status: "Currently Learning" | "Researching" | "Planned";
  url: string;
  notes: string;
}
