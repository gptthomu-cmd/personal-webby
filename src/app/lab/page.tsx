import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, Printer, Server, Sparkles, Terminal, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { TECH_STACK, TECH_TOPICS } from "@/data/technology";

export const metadata: Metadata = {
  title: "THOMU LAB — Innovation Studio",
  description:
    "THOMU LAB: Experiments, local AI, self-hosted Ubuntu infrastructure, 3D printing, creative technology, and software prototypes.",
  alternates: { canonical: "/lab" },
};

const EXPERIMENTS = [
  {
    title: "Local LLM Inference on Ubuntu Server",
    category: "Local AI & Infrastructure",
    status: "Active Experiment" as const,
    accent: "cyan" as const,
    summary:
      "Running Ollama and Open WebUI on Lenovo ThinkCentre M920q (Ubuntu 24.04 LTS) behind Tailscale and Cloudflare Tunnels with zero public port forwarding.",
  },
  {
    title: "Interactive Three.js WebGL Centerpiece",
    category: "3D Web & Motion",
    status: "Completed" as const,
    accent: "teal" as const,
    summary:
      "Built the scroll-choreographed obsidian prism using React Three Fiber, MeshTransmissionMaterial, and adaptive pixel ratio with WebGL fallback.",
  },
  {
    title: "3D-Printed Homelab & Desk Mounts",
    category: "3D Printing & Hardware",
    status: "Active Experiment" as const,
    accent: "gold" as const,
    summary:
      "Designing functional enclosures, cable routing clips, and compact server mounts using additive fabrication.",
  },
  {
    title: "Automated Knowledge Synthesis Pipeline",
    category: "Automation & RAG",
    status: "Planned" as const,
    accent: "neutral" as const,
    summary:
      "Nightly n8n workflow connecting curated research notes in THOMU Second Brain to local semantic retrieval.",
  },
];

export default function ThomuLabPage() {
  const activeStack = TECH_STACK.filter((t) => t.usage === "active");
  const exploringStack = TECH_STACK.filter((t) => t.usage === "exploring");

  return (
    <div className="min-h-screen py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
        <SectionHeader
          eyebrow="Innovation Studio"
          title="THOMU LAB"
          description="A dedicated R&D environment for local AI, self-hosted Ubuntu infrastructure, 3D printing, creative technology, and rapid software prototypes."
          accent="cyan"
        />

        {/* Experiments & Prototypes */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            <Sparkles className="h-4 w-4" />
            <span>Experiments &amp; Prototypes</span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {EXPERIMENTS.map((exp) => (
              <article
                key={exp.title}
                className="liquid-glass rounded-2xl p-6 transition hover:border-white/[0.2]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#8E8E93]">
                    {exp.category}
                  </span>
                  <Badge variant={exp.accent}>{exp.status}</Badge>
                </div>
                <h2 className="mt-3 text-lg font-semibold text-[#F5F5F7]">
                  {exp.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
                  {exp.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Subsections Grid */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#14B8A6]">
            <Cpu className="h-4 w-4" />
            <span>Research Domains</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_TOPICS.slice(0, 9).map((topic) => (
              <div key={topic.title} className="liquid-glass rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-[#F5F5F7]">
                  {topic.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E93]">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Stack Split */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center gap-2 text-[#38BDF8]">
              <Server className="h-4 w-4" />
              <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                Actively Used Stack
              </h2>
            </div>
            <div className="mt-4 space-y-3">
              {activeStack.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F5F5F7]">{item.name}</p>
                    <p className="text-xs text-[#8E8E93]">{item.domain}</p>
                  </div>
                  <Badge variant="teal">{item.classification || "Active"}</Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center gap-2 text-[#D6B36A]">
              <Wrench className="h-4 w-4" />
              <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                Experimenting &amp; Researching
              </h2>
            </div>
            <div className="mt-4 space-y-3">
              {exploringStack.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F5F5F7]">{item.name}</p>
                    <p className="text-xs text-[#8E8E93]">{item.domain}</p>
                  </div>
                  <Badge variant="gold">{item.classification || "Exploring"}</Badge>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <div className="liquid-glass flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <Printer className="h-5 w-5 text-[#38BDF8]" />
            <div>
              <p className="text-sm font-semibold text-[#F5F5F7]">
                Explore the AI Core &amp; Full Project Universe
              </p>
              <p className="text-xs text-[#8E8E93]">
                See how THOMU LAB feeds into My_AI_OS, THOMU Life OS, and NKT Group systems.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/ai-ecosystem"
              className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]"
            >
              <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" />
              AI Ecosystem
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-white/25"
            >
              <Layers className="h-3.5 w-3.5" />
              All Projects
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
