"use client";

import { useState } from "react";
import { Lightbulb, ChevronDown } from "lucide-react";
import { IDEAS } from "@/data/ideas";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "AI Systems", "Ventures", "Digital Products", "Automation", "Research"] as const;

export function IdeasExplorer() {
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>(IDEAS[0]?.id ?? null);

  const filtered =
    selectedCat === "All"
      ? IDEAS
      : IDEAS.filter((item) => item.category === selectedCat);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-xs font-medium transition",
              selectedCat === cat
                ? "border-[#00D9FF]/50 bg-[#00D9FF]/15 text-[#F5F7FA]"
                : "border-white/10 bg-[#121820] text-[#929DAA] hover:text-[#F5F7FA]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((idea) => {
          const isOpen = expandedId === idea.id;
          return (
            <article
              key={idea.id}
              id={idea.id}
              className="glass-panel rounded-2xl p-6 transition hover:border-white/15"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant={idea.accent}>{idea.status}</Badge>
                    <Badge variant="neutral">{idea.category}</Badge>
                    <span className="font-mono text-xs text-[#929DAA]">
                      {idea.date}
                    </span>
                  </div>
                  <h2 className="flex items-center gap-2 text-xl font-semibold text-[#F5F7FA]">
                    <Lightbulb className="h-4 w-4 shrink-0 text-[#D6B46A]" />
                    {idea.title}
                  </h2>
                  <p className="max-w-3xl text-sm leading-relaxed text-[#929DAA]">
                    {idea.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : idea.id)}
                  aria-expanded={isOpen}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-[#0D0F12] px-3.5 py-2 text-xs font-medium text-[#F5F7FA] transition hover:border-[#00D9FF]/40"
                >
                  {isOpen ? "Hide Notes" : "Development Notes"}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      isOpen && "rotate-180 text-[#00D9FF]"
                    )}
                  />
                </button>
              </div>

              {isOpen && (
                <div className="mt-5 grid gap-4 border-t border-white/[0.06] pt-5 md:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.06] bg-[#0D0F12]/70 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00BFA6]">
                      Potential Impact
                    </p>
                    <p className="mt-1.5 text-sm text-[#F5F7FA]">
                      {idea.potentialImpact}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-[#0D0F12]/70 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00D9FF]">
                      Development Notes
                    </p>
                    <ul className="mt-1.5 space-y-1.5">
                      {idea.notes.map((note) => (
                        <li key={note} className="text-sm text-[#929DAA]">
                          • {note}
                        </li>
                      ))}
                    </ul>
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
