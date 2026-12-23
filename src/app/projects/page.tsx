import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore THOMU's project portfolio across AI & Automation, Personal Technology, Business, Digital Products, Creator Projects, Experiments, and Infrastructure.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Portfolio & Systems"
            title="Projects"
            description="A transparent portfolio of operating systems, AI orchestration experiments, creator tools, and business initiatives at various stages—from research and planning to active builds."
            accent="cyan"
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsExplorer />
        </div>
      </section>
    </div>
  );
}
