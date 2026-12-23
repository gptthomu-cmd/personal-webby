"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Box,
  Briefcase,
  Compass,
  Cpu,
  Film,
  Gamepad2,
  Layers,
  Lightbulb,
  Network,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { WORLD_DOMAINS } from "@/data/world";
import { PROJECTS } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { AccentColor } from "@/types/content";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Compass,
  Cpu,
  Sparkles,
  Briefcase,
  TrendingUp,
  Layers,
  Film,
  Gamepad2,
  Box,
  Network,
  Workflow,
  Lightbulb,
};

const accentBorder: Record<AccentColor, string> = {
  cyan: "hover:border-[#00D9FF]/45",
  teal: "hover:border-[#00BFA6]/45",
  gold: "hover:border-[#D6B46A]/45",
};

const accentText: Record<AccentColor, string> = {
  cyan: "text-[#00D9FF]",
  teal: "text-[#00BFA6]",
  gold: "text-[#D6B46A]",
};

export function MyWorldExplorer() {
  const [filter, setFilter] = useState<"all" | AccentColor>("all");

  const filteredDomains =
    filter === "all"
      ? WORLD_DOMAINS
      : WORLD_DOMAINS.filter((d) => d.accent === filter);

  return (
    <div className="space-y-10">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { key: "all", label: "All 12 Domains" },
          { key: "cyan", label: "AI & Tech Systems" },
          { key: "gold", label: "Business & Hardware" },
          { key: "teal", label: "Creative & Digital" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key as "all" | AccentColor)}
            className={cn(
              "rounded-xl border px-4 py-2 text-xs font-medium transition",
              filter === tab.key
                ? "border-[#00D9FF]/50 bg-[#00D9FF]/15 text-[#F5F7FA]"
                : "border-white/10 bg-[#121820] text-[#929DAA] hover:border-white/20 hover:text-[#F5F7FA]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Domains Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredDomains.map((domain) => {
          const Icon = iconMap[domain.iconName] || Compass;
          const relatedProjects = PROJECTS.filter((p) =>
            domain.relatedProjectSlugs.includes(p.slug)
          );

          return (
            <article
              key={domain.id}
              id={domain.id}
              className={cn(
                "glass-panel flex flex-col justify-between rounded-2xl p-6 transition",
                accentBorder[domain.accent]
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0D0F12]">
                    <Icon className={cn("h-5 w-5", accentText[domain.accent])} />
                  </div>
                  <Badge variant={domain.accent}>{domain.subtitle}</Badge>
                </div>

                <h2 className="mt-5 text-xl font-semibold text-[#F5F7FA]">
                  {domain.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#929DAA]">
                  {domain.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {domain.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-white/[0.06] bg-[#0D0F12]/70 px-2.5 py-1 font-mono text-[11px] text-[#929DAA]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {relatedProjects.length > 0 && (
                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#929DAA]">
                    Related Projects
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {relatedProjects.map((proj) => (
                      <Link
                        key={proj.slug}
                        href={`/projects/${proj.slug}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#171E26] px-2.5 py-1 text-xs font-medium text-[#F5F7FA] transition hover:border-[#00D9FF]/40 hover:text-[#00D9FF]"
                      >
                        {proj.name}
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
