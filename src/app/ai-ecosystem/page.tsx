import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Cpu, Database, Lock, Network, ShieldCheck, Workflow } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "AI Ecosystem — THOMU AI Core",
  description:
    "Conceptual public architecture of THOMU AI Core, specialized agents, local inference on Ubuntu Server, and privacy boundaries.",
  alternates: { canonical: "/ai-ecosystem" },
};

const AGENTS = [
  { name: "Personal Agent", role: "Life OS alignment, daily priorities, and habit synthesis", status: "Building" as const },
  { name: "Knowledge Agent", role: "Second Brain retrieval, tagging, and research distillation", status: "Active" as const },
  { name: "Research Agent", role: "Structured technical & market investigation", status: "Experimental" as const },
  { name: "AI CFO", role: "Cash-flow modeling & scenario analysis with human sign-off", status: "Planned" as const },
  { name: "Creator Agent", role: "Apex Creator OS scripting, hooks, and asset organization", status: "Building" as const },
  { name: "Automation Agent", role: "Webhook routing, scheduled jobs, and n8n orchestration", status: "Building" as const },
  { name: "Business Agent", role: "NKT Group operational workflows and EV telemetry insights", status: "Planned" as const },
  { name: "Development Agent", role: "Architecture review, schema checks, and build assistance", status: "Active" as const },
];

const INFRA_LAYERS = [
  { icon: Cpu, title: "Local Inference (Ollama)", detail: "Private open-weight models running on Ubuntu Server for sensitive context." },
  { icon: Network, title: "Cloud AI Routing", detail: "Frontier models invoked selectively for complex reasoning when appropriate." },
  { icon: Database, title: "PostgreSQL & SQLite", detail: "Structured relational ledgers and local-first knowledge stores." },
  { icon: Workflow, title: "n8n & Webhook Pipelines", detail: "Deterministic workflow orchestration connecting tools and triggers." },
];

export default function AiEcosystemPage() {
  return (
    <div className="min-h-screen py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
        <SectionHeader
          eyebrow="Conceptual Architecture"
          title="THOMU AI Ecosystem"
          description="A public architectural overview of how THOMU AI Core coordinates specialized agents, local Ubuntu inference, and deterministic software—while keeping all private data strictly isolated."
          accent="cyan"
        />

        {/* Core Hub + 8 Agents */}
        <section className="liquid-glass rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10">
                <Bot className="h-5 w-5 text-[#38BDF8]" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#F5F5F7]">
                  THOMU AI CORE
                </h2>
                <p className="font-mono text-xs text-[#8E8E93]">
                  Central Orchestration &amp; Routing Layer
                </p>
              </div>
            </div>
            <Badge variant="cyan">Conceptual Blueprint</Badge>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AGENTS.map((agent) => (
              <div
                key={agent.name}
                className="rounded-xl border border-white/[0.08] bg-[#050507]/60 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#F5F5F7]">
                    {agent.name}
                  </h3>
                  <Badge
                    variant={
                      agent.status === "Active"
                        ? "teal"
                        : agent.status === "Building"
                        ? "cyan"
                        : agent.status === "Experimental"
                        ? "gold"
                        : "neutral"
                    }
                  >
                    {agent.status}
                  </Badge>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#8E8E93]">
                  {agent.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Infrastructure */}
        <section className="space-y-6">
          <h2 className="text-xl font-semibold text-[#F5F5F7]">
            Infrastructure &amp; Data Flow
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INFRA_LAYERS.map((layer) => {
              const Icon = layer.icon;
              return (
                <div key={layer.title} className="liquid-glass rounded-2xl p-5">
                  <Icon className="h-5 w-5 text-[#38BDF8]" />
                  <h3 className="mt-3 text-sm font-semibold text-[#F5F5F7]">
                    {layer.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E93]">
                    {layer.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Privacy Boundary */}
        <section className="liquid-glass flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#14B8A6]">
              <ShieldCheck className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">
                Security &amp; Isolation Boundary
              </span>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#8E8E93]">
              <Lock className="mr-1.5 inline h-3.5 w-3.5 text-[#38BDF8]" />
              Public visitors interact only with approved public information. Private AI CFO records, personal Life OS data, internal endpoints, and credentials never touch the public web layer.
            </p>
          </div>
          <Link
            href="/lab"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.05] px-5 py-2.5 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/50"
          >
            Visit THOMU LAB
            <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" />
          </Link>
        </section>
      </div>
    </div>
  );
}
