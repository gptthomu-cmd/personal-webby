"use client";

import { useState } from "react";
import { Film, Image as ImageIcon, Layers, Sparkles } from "lucide-react";
import { CREATOR_CATEGORIES, CREATOR_WORKS } from "@/data/creator";
import { Badge } from "@/components/ui/Badge";
import { AbstractVisual } from "@/components/ui/AbstractVisual";
import { cn } from "@/lib/utils";

export function CreatorGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const items =
    activeCategory === "All"
      ? CREATOR_WORKS
      : CREATOR_WORKS.filter((item) => item.category === activeCategory);

  const getFormatIcon = (format: string) => {
    switch (format) {
      case "Video":
        return <Film className="h-3.5 w-3.5 text-[#00BFA6]" />;
      case "Design":
        return <ImageIcon className="h-3.5 w-3.5 text-[#00D9FF]" />;
      case "System":
        return <Layers className="h-3.5 w-3.5 text-[#D6B46A]" />;
      default:
        return <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CREATOR_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-xs font-medium transition",
              activeCategory === cat
                ? "border-[#00BFA6]/50 bg-[#00BFA6]/15 text-[#F5F7FA]"
                : "border-white/10 bg-[#121820] text-[#929DAA] hover:text-[#F5F7FA]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((work) => (
          <article
            key={work.id}
            className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <AbstractVisual
                pattern={
                  work.format === "Video"
                    ? "waves"
                    : work.format === "Design"
                    ? "prism"
                    : "matrix"
                }
                accent={work.accent}
                label={`${work.format} · ${work.aspect}`}
                className="h-44 w-full"
              />

              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#929DAA]">
                  {getFormatIcon(work.format)}
                  {work.category}
                </span>
                <Badge variant={work.status === "Placeholder" ? "neutral" : work.accent}>
                  {work.status}
                </Badge>
              </div>

              <h2 className="mt-3 text-lg font-semibold text-[#F5F7FA]">
                {work.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                {work.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
              {work.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[#929DAA]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
