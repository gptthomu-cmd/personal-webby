"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { PROJECTS, PROJECT_CATEGORIES, PROJECT_STATUSES } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { AbstractVisual } from "@/components/ui/AbstractVisual";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { cn } from "@/lib/utils";
import { ProjectCategory, ProjectStatus } from "@/types/content";

export function ProjectsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesStatus =
        selectedStatus === "All" || project.status === selectedStatus;
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesStatus && matchesQuery;
    });
  }, [selectedCategory, selectedStatus, query]);

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="glass-panel space-y-5 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search */}
          <div className="relative flex-1 md:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#929DAA]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by project name, technology, or keyword..."
              className="w-full rounded-xl border border-white/10 bg-[#0D0F12] py-2.5 pl-10 pr-4 text-sm text-[#F5F7FA] placeholder-[#929DAA] outline-none transition focus:border-[#00D9FF]/50"
            />
          </div>

          {/* Status Dropdown */}
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#929DAA]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#00D9FF]" />
              Status:
            </span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as ProjectStatus | "All")}
              aria-label="Filter projects by status"
              className="rounded-xl border border-white/10 bg-[#0D0F12] px-3.5 py-2 text-xs font-medium text-[#F5F7FA] outline-none focus:border-[#00D9FF]/50"
            >
              <option value="All">All Statuses</option>
              {PROJECT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition",
              selectedCategory === "All"
                ? "border-[#00D9FF]/50 bg-[#00D9FF]/15 text-[#F5F7FA]"
                : "border-white/10 bg-[#0D0F12] text-[#929DAA] hover:text-[#F5F7FA]"
            )}
          >
            All Categories ({PROJECTS.length})
          </button>
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition",
                selectedCategory === category
                  ? "border-[#00D9FF]/50 bg-[#00D9FF]/15 text-[#F5F7FA]"
                  : "border-white/10 bg-[#0D0F12] text-[#929DAA] hover:text-[#F5F7FA]"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center">
          <p className="text-base font-medium text-[#F5F7FA]">
            No projects match the current filters.
          </p>
          <p className="mt-1 text-sm text-[#929DAA]">
            Try clearing your search query or selecting All Categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedStatus("All");
              setQuery("");
            }}
            className="mt-5 rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/15 px-4 py-2 text-xs font-medium text-[#F5F7FA]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <SpotlightCard key={project.slug} accent={project.accent}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col justify-between p-5"
              >
                <div>
                  <AbstractVisual
                    pattern={project.visualPattern}
                    accent={project.accent}
                    label={project.category}
                    className="h-40 w-full"
                  />

                  <div className="mt-5 flex items-start justify-between gap-3">
                    <h2 className="text-lg font-semibold text-[#F5F7FA] transition group-hover:text-[#00D9FF]">
                      {project.name}
                    </h2>
                    <Badge variant={project.accent}>{project.status}</Badge>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-white/[0.06] pt-4">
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
                  <div className="flex items-center justify-between text-xs text-[#929DAA]">
                    <span className="font-mono">{project.timeline}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#F5F7FA] group-hover:text-[#00D9FF]">
                      Inspect
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
}
