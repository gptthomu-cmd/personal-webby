import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Cpu, Layers, Sparkles } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { AbstractVisual } from "@/components/ui/AbstractVisual";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { BorderTrail } from "@/components/motion/BorderTrail";
import { Reveal } from "@/components/motion/Reveal";
import { SITE_CONFIG } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { WORLD_DOMAINS } from "@/data/world";
import { NOW_DATA } from "@/data/now";
import { ARTICLES } from "@/data/insights";
import { VENTURES } from "@/data/ventures";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);
  const highlightedDomains = WORLD_DOMAINS.slice(0, 6);

  return (
    <>
      <HeroSection />

      {/* 1. Introductory Section — Who I Am */}
      <section id="intro" className="border-b border-white/[0.06] bg-[#0D0F12] py-20 sm:py-28">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <SectionHeader
                eyebrow="Digital Headquarters"
                title="Architecting Systems, Ventures, and Intelligent Leverage."
                description="I am George S. Thomas—known online as THOMU (thomudidnot)—based in Kerala, India. Rather than limiting myself to traditional software engineering, I focus on the intersection of AI orchestration, system architecture, automation, creative storytelling, and real-world business operations."
                accent="cyan"
              />
              <div className="flex flex-wrap gap-2 pt-1">
                {SITE_CONFIG.roles.map((role) => (
                  <Badge key={role} variant="neutral">
                    {role}
                  </Badge>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#00D9FF] transition hover:gap-3"
                >
                  Read my full biography
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6B46A]">
                Core Positioning
              </p>
              <div className="mt-5 space-y-5">
                <div className="border-l-2 border-[#00D9FF]/50 pl-4">
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">
                    AI Orchestration &amp; Systems
                  </h3>
                  <p className="mt-1 text-sm text-[#929DAA]">
                    Connecting specialized AI models, local inference, and automation pipelines into dependable personal and business operating systems.
                  </p>
                </div>
                <div className="border-l-2 border-[#00BFA6]/50 pl-4">
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">
                    Entrepreneurship &amp; Real Assets
                  </h3>
                  <p className="mt-1 text-sm text-[#929DAA]">
                    Applying modern digital systems to ground-level ventures within the Nedumpurath / NKT Group ecosystem and future-focused initiatives.
                  </p>
                </div>
                <div className="border-l-2 border-[#D6B46A]/50 pl-4">
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">
                    Creative Direction &amp; Craft
                  </h3>
                  <p className="mt-1 text-sm text-[#929DAA]">
                    Blending video editing, minimalist futuristic design, and visual storytelling to communicate ideas with precision.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2. Featured Projects */}
      <section className="border-b border-white/[0.06] bg-[#121820]/60 py-20 sm:py-28">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Selected Systems"
              title="Featured Projects"
              description="Active builds, architectural prototypes, and personal operating systems inside the THOMU ecosystem."
              accent="teal"
            />
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-[#171E26] px-4 py-2.5 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00D9FF]/40"
            >
              All 9 Projects
              <ArrowRight className="h-4 w-4 text-[#00D9FF]" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <SpotlightCard key={project.slug} accent={project.accent}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <AbstractVisual
                      pattern={project.visualPattern}
                      accent={project.accent}
                      label={project.category}
                      className="h-44 w-full"
                    />
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <h3 className="text-xl font-semibold text-[#F5F7FA] transition group-hover:text-[#00D9FF]">
                        {project.name}
                      </h3>
                      <Badge variant={project.accent}>{project.status}</Badge>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#929DAA]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[#929DAA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#929DAA] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00D9FF]" />
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 3. Identity & Interests (My World Preview) */}
      <section className="border-b border-white/[0.06] bg-[#0D0F12] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="12 Domains"
              title="Inside My World"
              description="The disciplines, industries, and creative territories that shape how I think, build, and invest my energy."
              accent="cyan"
            />
            <Link
              href="/my-world"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-[#121820] px-4 py-2.5 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00BFA6]/40"
            >
              Explore All 12 Domains
              <Compass className="h-4 w-4 text-[#00BFA6]" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlightedDomains.map((domain) => (
              <Link
                key={domain.id}
                href={`/my-world#${domain.id}`}
                className="glass-panel glass-panel-hover group rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <Badge variant={domain.accent}>{domain.subtitle}</Badge>
                  <ArrowUpRight className="h-4 w-4 text-[#929DAA] transition group-hover:text-[#00D9FF]" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F5F7FA]">
                  {domain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                  {domain.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Personal Philosophy */}
      <section className="border-b border-white/[0.06] bg-[#121820]/70 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Operating Principle"
            title="Dream in mind → Work in silence → Build with purpose → Leave a legacy."
            description="A four-stage standard for patience, execution, and long-term impact."
            align="center"
            accent="gold"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.philosophySteps.map((item) => (
              <div
                key={item.step}
                className="glass-panel relative rounded-2xl p-6 transition hover:border-[#D6B46A]/35"
              >
                {item.step === "01" && <BorderTrail size={64} duration={8} />}
                <span className="font-mono text-xs font-semibold tracking-widest text-[#D6B46A]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[#F5F7FA]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Currently Building (Now Preview) */}
      <section className="border-b border-white/[0.06] bg-[#0D0F12] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <SectionHeader
                eyebrow={`Now · ${NOW_DATA.lastUpdated}`}
                title="What I’m Building Right Now"
                description={NOW_DATA.headline}
                accent="teal"
              />
              <p className="text-sm leading-relaxed text-[#929DAA]">
                {NOW_DATA.summary}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/now"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#00BFA6]/40 bg-[#00BFA6]/12 px-5 py-2.5 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00BFA6]"
                >
                  <Sparkles className="h-4 w-4 text-[#00BFA6]" />
                  Open Now Page
                </Link>
                <Link
                  href="/ventures"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#121820] px-5 py-2.5 text-sm font-medium text-[#929DAA] transition hover:text-[#F5F7FA]"
                >
                  <Layers className="h-4 w-4" />
                  Business &amp; Ventures
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {NOW_DATA.currentFocus.map((focus) => (
                <div
                  key={focus.title}
                  className="glass-panel flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#171E26]">
                    <Cpu className="h-4 w-4 text-[#00D9FF]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#F5F7FA]">
                      {focus.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#929DAA]">{focus.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5b. Ventures, Insights & Ecosystem Universe */}
      <section className="border-b border-white/[0.06] bg-[#0D0F12] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Ventures Strip */}
          <div>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="Business Ecosystem"
                title="Ventures & Assets"
                description="Grounded commercial operations and emerging infrastructure under Nedumpurath / NKT Group."
                accent="gold"
              />
              <Link
                href="/ventures"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#D6B46A] hover:underline"
              >
                Explore Ventures
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {VENTURES.map((v) => (
                <Link
                  key={v.id}
                  href="/ventures"
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <Badge variant={v.accent}>{v.sector}</Badge>
                  <h3 className="mt-3 text-base font-semibold text-[#F5F7FA]">
                    {v.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#929DAA]">
                    {v.role}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Latest Insights */}
          <div>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="Insights & Writing"
                title="Latest Perspectives"
                description="Notes on AI orchestration, systems architecture, and entrepreneurship."
                accent="cyan"
              />
              <Link
                href="/insights"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#00D9FF] hover:underline"
              >
                All Insights
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {ARTICLES.slice(0, 3).map((article) => (
                <Link
                  key={article.slug}
                  href={`/insights/${article.slug}`}
                  className="glass-panel glass-panel-hover group rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={article.accent}>{article.category}</Badge>
                    <span className="font-mono text-[11px] text-[#929DAA]">
                      {article.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[#F5F7FA] group-hover:text-[#00D9FF]">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#929DAA]">
                    {article.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Contact CTA */}
      <section className="relative overflow-hidden bg-[#121820]/80 py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
            Connect &amp; Collaborate
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
            Open to meaningful ventures, AI systems, and creative collaborations.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#929DAA]">
            Whether it’s a business enquiry, a technology architecture discussion, or a creative project, let’s start a focused conversation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#00D9FF]/50 bg-[#00D9FF]/15 px-6 py-3.5 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00D9FF] hover:bg-[#00D9FF]/25"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4 text-[#00D9FF]" />
            </Link>
            <Link
              href="/ideas"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#171E26] px-6 py-3.5 text-sm font-medium text-[#929DAA] transition hover:text-[#F5F7FA]"
            >
              Explore Ideas Lab
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
