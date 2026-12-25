"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { AccentColor } from "@/types/content";

interface EcosystemCluster {
  id: string;
  label: string;
  accent: AccentColor;
  systems: { name: string; status: "Active" | "Building" | "Planned" | "Experimental"; href?: string }[];
  summary: string;
}

const CLUSTERS: EcosystemCluster[] = [
  {
    id: "personal",
    label: "Personal Systems",
    accent: "cyan",
    summary: "Core personal operating systems for clarity, execution, and digital identity.",
    systems: [
      { name: "THOMU Life OS", status: "Building", href: "/projects/thomu-life-os" },
      { name: "Apex Creator OS", status: "Building", href: "/projects/apex-creator-os" },
      { name: "My_AI_OS", status: "Experimental", href: "/projects/my-ai-os" },
      { name: "THOMU Digital Ecosystem", status: "Building", href: "/projects/thomu-digital-ecosystem" },
    ],
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    accent: "cyan",
    summary: "AI orchestration, specialized agents, local inference, and intelligent workflows.",
    systems: [
      { name: "THOMU AI CFO", status: "Planned", href: "/projects/thomu-ai-cfo" },
      { name: "AI Automation Ecosystem", status: "Building", href: "/projects/thomu-ai-automation-ecosystem" },
      { name: "Local AI & RAG", status: "Experimental", href: "/technology" },
    ],
  },
  {
    id: "knowledge",
    label: "Knowledge Systems",
    accent: "teal",
    summary: "Structured research, synthesis, and lifelong learning architecture.",
    systems: [
      { name: "THOMU Second Brain", status: "Active", href: "/projects/thomu-second-brain" },
      { name: "Learning Roadmap", status: "Active", href: "/learning" },
      { name: "Public Resources", status: "Active", href: "/resources" },
    ],
  },
  {
    id: "tech",
    label: "Technology & Innovation",
    accent: "gold",
    summary: "Self-hosted Ubuntu infrastructure, open-source tooling, and 3D prototyping.",
    systems: [
      { name: "THOMU LAB", status: "Experimental", href: "/projects/thomu-lab" },
      { name: "Self-Hosted Infra", status: "Active", href: "/technology" },
      { name: "Ideas Laboratory", status: "Active", href: "/ideas" },
    ],
  },
  {
    id: "business",
    label: "Business Ecosystem",
    accent: "gold",
    summary: "Real-world ventures and operational modernization under Nedumpurath / NKT Group.",
    systems: [
      { name: "NKT Group OS", status: "Planned", href: "/projects/nkt-group-os" },
      { name: "NKT Vessels House", status: "Active", href: "/ventures" },
      { name: "Nedumpurath Towers", status: "Active", href: "/ventures" },
      { name: "NKT Charge Hub", status: "Building", href: "/ventures" },
    ],
  },
  {
    id: "creative",
    label: "Creative Ecosystem",
    accent: "teal",
    summary: "Video editing, visual storytelling, design systems, and interactive media.",
    systems: [
      { name: "Creator Portfolio", status: "Building", href: "/creator" },
      { name: "Gaming & Hardware", status: "Active", href: "/gaming" },
      { name: "Insights & Publishing", status: "Active", href: "/insights" },
    ],
  },
];

export function EcosystemGraph() {
  const [selected, setSelected] = useState<EcosystemCluster>(CLUSTERS[0]);

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.06] pb-6 md:flex-row md:items-center">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
            Interactive Ecosystem Map
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-[#F5F7FA]">
            The THOMU System Architecture
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[#929DAA]">
          Select any cluster below to inspect its connected systems and honest operational status.
        </p>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Cluster Selector Nodes */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
          {CLUSTERS.map((cluster) => {
            const active = selected.id === cluster.id;
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => setSelected(cluster)}
                className={cn(
                  "rounded-xl border p-4 text-left transition",
                  active
                    ? "border-[#00D9FF]/60 bg-[#00D9FF]/10 shadow-[0_0_20px_rgba(0,217,255,0.12)]"
                    : "border-white/[0.08] bg-[#0D0F12]/70 hover:border-white/20"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      active ? "bg-[#00D9FF]" : "bg-[#929DAA]/40"
                    )}
                  />
                  <span className="font-mono text-[10px] text-[#929DAA]">
                    {cluster.systems.length} nodes
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-[#F5F7FA]">
                  {cluster.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Cluster Detail */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0D0F12]/90 p-6 lg:col-span-5">
          <Badge variant={selected.accent}>{selected.label}</Badge>
          <p className="mt-3 text-sm leading-relaxed text-[#929DAA]">
            {selected.summary}
          </p>

          <div className="mt-5 space-y-2.5">
            {selected.systems.map((sys) => (
              <div
                key={sys.name}
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#151C24]/70 px-3.5 py-2.5"
              >
                {sys.href ? (
                  <Link
                    href={sys.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F7FA] transition hover:text-[#00D9FF]"
                  >
                    {sys.name}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <span className="text-sm font-medium text-[#F5F7FA]">
                    {sys.name}
                  </span>
                )}
                <Badge
                  variant={
                    sys.status === "Active"
                      ? "teal"
                      : sys.status === "Building"
                      ? "cyan"
                      : sys.status === "Experimental"
                      ? "gold"
                      : "neutral"
                  }
                >
                  {sys.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
