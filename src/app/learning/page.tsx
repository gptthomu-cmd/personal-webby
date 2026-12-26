import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, Compass, Layers } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { LEARNING_PLATFORMS } from "@/data/learning";

export const metadata: Metadata = {
  title: "Learning & Development",
  description:
    "Continuous learning roadmap of George S. Thomas (THOMU) across AI, system architecture, business, finance, and creative craft.",
  alternates: { canonical: "/learning" },
};

const LEARNING_TOPICS = [
  "Artificial Intelligence & Agents",
  "System Architecture & Automation",
  "Software & Web Technologies",
  "Business & Entrepreneurship",
  "Finance & Investing",
  "Video Editing & Design",
];

const ROADMAP = [
  { phase: "Active", title: "AI Orchestration & Local Inference", detail: "Deepening multi-agent workflows, structured outputs, and private Ollama setups." },
  { phase: "Active", title: "Full-Stack Product Architecture", detail: "Refining Next.js, TypeScript, PostgreSQL schemas, and security fundamentals." },
  { phase: "Ongoing", title: "Capital Allocation & Business Systems", detail: "Studying Indian markets, asset classes, and operational modernization." },
  { phase: "Ongoing", title: "Visual Storytelling & Motion", detail: "Improving editing rhythm, sound design, and dark editorial design systems." },
];

export default function LearningPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Lifelong Learner"
            title="Learning & Development"
            description="An honest, transparent view of what I am currently studying, researching, and building skills in—without inflated claims."
            accent="teal"
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {LEARNING_TOPICS.map((t) => (
              <Badge key={t} variant="neutral">{t}</Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {/* Platforms & Courses */}
          <div>
            <div className="flex items-center gap-2 text-[#00D9FF]">
              <BookOpen className="h-4 w-4" />
              <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                Platforms &amp; Programs
              </h2>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {LEARNING_PLATFORMS.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={
                          item.status === "Currently Learning"
                            ? "teal"
                            : item.status === "Researching"
                            ? "cyan"
                            : "neutral"
                        }
                      >
                        {item.status}
                      </Badge>
                      <ArrowUpRight className="h-4 w-4 text-[#929DAA] group-hover:text-[#00D9FF]" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[#F5F7FA]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#00BFA6]">
                      {item.focus}
                    </p>
                    <p className="mt-2 text-sm text-[#929DAA]">{item.notes}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Learning Roadmap */}
          <div>
            <div className="flex items-center gap-2 text-[#D6B46A]">
              <Compass className="h-4 w-4" />
              <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                Learning Roadmap
              </h2>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {ROADMAP.map((step) => (
                <div key={step.title} className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#D6B46A]" />
                    <span className="font-mono text-xs text-[#D6B46A]">{step.phase}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-[#F5F7FA]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#929DAA]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Stage Knowledge Loop */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
              Knowledge Workflow · Second Brain Integration Ready
            </p>
            <h2 className="mt-2 text-xl font-semibold text-[#F5F7FA]">
              Learn → Experiment → Build → Document → Publish
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-5">
              {[
                { step: "01", label: "Learn", detail: "Courses, docs & foundational theory" },
                { step: "02", label: "Experiment", detail: "Hands-on sandboxes in THOMU LAB" },
                { step: "03", label: "Build", detail: "Practical systems & real prototypes" },
                { step: "04", label: "Document", detail: "Structured notes in Second Brain" },
                { step: "05", label: "Publish", detail: "Share distilled insights publicly" },
              ].map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-xl border border-white/[0.08] bg-[#0D0F12]/70 p-4"
                >
                  <span className="font-mono text-[10px] text-[#00D9FF]">
                    {stage.step}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#F5F7FA]">
                    {stage.label}
                  </p>
                  <p className="mt-1 text-xs text-[#929DAA]">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
