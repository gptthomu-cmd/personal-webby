"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Compass, FileText } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ARTICLES } from "@/data/insights";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { AbstractVisual } from "@/components/ui/AbstractVisual";
import { ChapterHeader, FadeInSection } from "@/components/ui/MotionPrimitives";

const CORE_AGENTS = [
  { name: "Personal Agent", desc: "Life OS goals & daily clarity", status: "Building" },
  { name: "Knowledge Agent", desc: "Second Brain synthesis & retrieval", status: "Active" },
  { name: "AI CFO", desc: "Cash-flow & scenario modeling", status: "Planned" },
  { name: "Automation Agent", desc: "n8n & Ubuntu server pipelines", status: "Building" },
];

export function FeaturedProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="featured-projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <ChapterHeader
              chapter="FEATURED SYSTEMS"
              title="Selected Projects"
              intro="Core personal operating systems, AI orchestration layers, and creator pipelines under active design and development."
            />
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 font-mono text-xs text-[#F5F5F7] transition hover:border-[#38BDF8]/50"
            >
              All {PROJECTS.length} Projects
              <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" />
            </Link>
          </div>
        </FadeInSection>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {featured.map((project, idx) => (
            <FadeInSection key={project.slug} delay={idx * 0.04}>
              <Link href={`/projects/${project.slug}`} className="block h-full">
                <GlassCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <AbstractVisual
                      pattern={project.visualPattern}
                      accent={project.accent}
                      label={project.category}
                      className="h-36 w-full"
                    />
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                        {project.name}
                      </h3>
                      <Badge variant={project.accent}>{project.status}</Badge>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-[#8E8E93]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" />
                  </div>
                </GlassCard>
              </Link>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiAndJournalSection() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: AI Ecosystem Preview */}
        <FadeInSection className="lg:col-span-5">
          <GlassCard interactive={false} className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                  <Bot className="h-3.5 w-3.5" />
                  AI Ecosystem
                </span>
                <Badge variant="cyan">Blueprint</Badge>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                THOMU AI Core
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#8E8E93]">
                Conceptual orchestration architecture coordinating specialized agents with local Ollama inference and strict privacy boundaries.
              </p>

              <div className="mt-5 space-y-2.5">
                {CORE_AGENTS.map((agent) => (
                  <div
                    key={agent.name}
                    className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/60 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#F5F5F7]">
                        {agent.name}
                      </p>
                      <p className="text-[11px] text-[#8E8E93]">{agent.desc}</p>
                    </div>
                    <Badge variant="neutral">{agent.status}</Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
              <Link
                href="/ai-ecosystem"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]"
              >
                Explore AI Core
                <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" />
              </Link>
              <Link
                href="/universe"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#8E8E93] transition hover:text-[#F5F5F7]"
              >
                <Compass className="h-3.5 w-3.5 text-[#38BDF8]" />
                3D Universe
              </Link>
            </div>
          </GlassCard>
        </FadeInSection>

        {/* Right: Latest Journal Entries */}
        <FadeInSection delay={0.05} className="lg:col-span-7">
          <GlassCard interactive={false} className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                  <FileText className="h-3.5 w-3.5" />
                  Journal &amp; Insights
                </span>
                <Link
                  href="/journal"
                  className="font-mono text-[11px] text-[#38BDF8] hover:underline"
                >
                  All Entries →
                </Link>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                Latest Writing &amp; System Notes
              </h3>

              <div className="mt-5 space-y-3">
                {ARTICLES.slice(0, 3).map((article) => (
                  <Link
                    key={article.slug}
                    href={`/insights/${article.slug}`}
                    className="group block rounded-xl border border-white/[0.06] bg-[#050507]/60 p-4 transition hover:border-[#38BDF8]/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={article.accent}>{article.category}</Badge>
                      <span className="font-mono text-[11px] text-[#52525B]">
                        {article.publishedAt} · {article.readingTime}
                      </span>
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-[#F5F5F7] group-hover:text-[#38BDF8]">
                      {article.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
                      {article.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </GlassCard>
        </FadeInSection>
      </div>
    </section>
  );
}
