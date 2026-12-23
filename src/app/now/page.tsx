import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Cpu, MapPin, Sparkles, Target } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { NOW_DATA } from "@/data/now";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Now — What I'm Building",
  description:
    "Live snapshot of what George S. Thomas (THOMU) is currently building, exploring, learning, and prioritizing.",
  alternates: { canonical: "/now" },
};

export default function NowPage() {
  const activeProjects = PROJECTS.filter((p) =>
    NOW_DATA.activeProjectSlugs.includes(p.slug)
  );

  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={`Updated ${NOW_DATA.lastUpdated}`}
            title="Now — What I’m Building"
            description={NOW_DATA.headline}
            accent="teal"
          />
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#929DAA]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#121820] px-3 py-1">
              <MapPin className="h-3.5 w-3.5 text-[#00BFA6]" />
              {NOW_DATA.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00BFA6]/30 bg-[#00BFA6]/10 px-3 py-1 font-mono text-[#00BFA6]">
              Status: Actively Building
            </span>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Current Focus */}
          <div>
            <h2 className="text-xl font-semibold text-[#F5F7FA]">
              Current Focus
            </h2>
            <p className="mt-1 text-sm text-[#929DAA]">{NOW_DATA.summary}</p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {NOW_DATA.currentFocus.map((item) => (
                <div key={item.title} className="glass-panel rounded-2xl p-6">
                  <Badge variant={item.accent}>Active Focus</Badge>
                  <h3 className="mt-4 text-lg font-semibold text-[#F5F7FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Active Projects */}
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-[#F5F7FA]">
                Active Projects
              </h2>
              <Link
                href="/projects"
                className="text-xs font-medium text-[#00D9FF] hover:underline"
              >
                View Full Portfolio →
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {activeProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="glass-panel glass-panel-hover group rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={project.accent}>{project.status}</Badge>
                    <ArrowUpRight className="h-4 w-4 text-[#929DAA] group-hover:text-[#00D9FF]" />
                  </div>
                  <h3 className="mt-4 font-semibold text-[#F5F7FA]">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#929DAA]">
                    {project.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* 4-Card Breakdown: Interests, Tech, Learning, Future */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#00D9FF]">
                <Sparkles className="h-4 w-4" />
                <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                  Current Interests
                </h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {NOW_DATA.currentInterests.map((interest) => (
                  <Badge key={interest} variant="neutral">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#00BFA6]">
                <Cpu className="h-4 w-4" />
                <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                  Technologies Being Explored
                </h2>
              </div>
              <ul className="mt-4 space-y-2">
                {NOW_DATA.exploringTech.map((tech) => (
                  <li key={tech} className="text-sm text-[#929DAA]">
                    • {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#D6B46A]">
                <BookOpen className="h-4 w-4" />
                <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                  Learning Priorities
                </h2>
              </div>
              <ul className="mt-4 space-y-2">
                {NOW_DATA.learningPriorities.map((item) => (
                  <li key={item} className="text-sm text-[#929DAA]">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#00D9FF]">
                <Target className="h-4 w-4" />
                <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                  Future Objectives
                </h2>
              </div>
              <ul className="mt-4 space-y-2">
                {NOW_DATA.futureObjectives.map((obj) => (
                  <li key={obj} className="text-sm text-[#929DAA]">
                    • {obj}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
