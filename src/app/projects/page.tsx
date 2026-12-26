import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore THOMU's project portfolio across AI & Automation, Personal Technology, Business, Digital Products, Creator Projects, Experiments, and Infrastructure.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Portfolio & Systems"
        title="Projects"
        description="A transparent portfolio of operating systems, AI orchestration experiments, creator tools, and business initiatives at various stages—from research and planning to active builds."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProjectsExplorer />
        </div>
      </section>
    </div>
  );
}
