import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { TECH_STACK, TECH_TOPICS } from "@/data/technology";

export const metadata: Metadata = {
  title: "Technology & AI",
  description:
    "How THOMU explores Artificial Intelligence, AI Agents, AI Orchestration, Local AI, Automation, and Self-Hosted Infrastructure.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyPage() {
  const activeTools = TECH_STACK.filter((t) => t.usage === "active");
  const exploringTools = TECH_STACK.filter((t) => t.usage === "exploring");

  return (
    <div className="bg-[#0D0F12]">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="AI Orchestration & Systems"
            title="Technology & AI"
            description="My focus isn't writing code for its own sake—it's orchestrating AI, self-hosted infrastructure, and modular software into useful, dependable systems."
            accent="cyan"
          />
        </div>
      </section>

      {/* Core Technology Domains */}
      <section className="border-b border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-[#F5F7FA]">
            Core Focus Areas
          </h2>
          <p className="mt-2 text-sm text-[#929DAA]">
            The 11 technical pillars across my projects and research.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_TOPICS.map((topic, index) => (
              <div key={topic.title} className="glass-panel rounded-2xl p-5">
                <span className="font-mono text-[11px] text-[#00D9FF]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#F5F7FA]">
                  {topic.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#929DAA]">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Actively Used vs Learning & Researching */}
      <section className="border-b border-white/[0.06] bg-[#121820]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Actively Used */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00BFA6]/30 bg-[#00BFA6]/10">
                  <Cpu className="h-5 w-5 text-[#00BFA6]" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-[#F5F7FA]">
                    Actively Used
                  </h2>
                  <p className="text-xs text-[#929DAA]">
                    Tools and platforms in my current workflow
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {activeTools.map((tool) => (
                  <div key={tool.name} className="glass-panel rounded-xl p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#F5F7FA]">
                        {tool.name}
                      </h3>
                      <div className="flex items-center gap-1.5">
                        {tool.classification && (
                          <Badge variant="neutral">{tool.classification}</Badge>
                        )}
                        <Badge variant="teal">{tool.domain}</Badge>
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#929DAA]">
                      {tool.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning & Researching */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10">
                  <Sparkles className="h-5 w-5 text-[#00D9FF]" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-[#F5F7FA]">
                    Learning &amp; Researching
                  </h2>
                  <p className="text-xs text-[#929DAA]">
                    Technologies I am actively studying and testing
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {exploringTools.map((tool) => (
                  <div key={tool.name} className="glass-panel rounded-xl p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#F5F7FA]">
                        {tool.name}
                      </h3>
                      <div className="flex items-center gap-1.5">
                        {tool.classification && (
                          <Badge variant="neutral">{tool.classification}</Badge>
                        )}
                        <Badge variant="cyan">{tool.domain}</Badge>
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#929DAA]">
                      {tool.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Link to Projects */}
      <section className="py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
              Applied Architecture
            </p>
            <h3 className="mt-1 text-xl font-semibold text-[#F5F7FA]">
              See how these technologies come together in My_AI_OS and THOMU LAB.
            </h3>
          </div>
          <div className="flex gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/15 px-5 py-2.5 text-sm font-medium text-[#F5F7FA]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 text-[#00D9FF]" />
            </Link>
            <Link
              href="/ideas"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#121820] px-5 py-2.5 text-sm font-medium text-[#929DAA] hover:text-[#F5F7FA]"
            >
              <Compass className="h-4 w-4" />
              Ideas Lab
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
