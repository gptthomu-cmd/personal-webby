"use client";

import { useState } from "react";
import { CheckCircle2, Compass } from "lucide-react";
import { MILESTONES } from "@/data/journey";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function JourneyTimeline() {
  const [view, setView] = useState<"all" | "verified" | "future">("all");

  const items = MILESTONES.filter((m) => {
    if (view === "verified") return m.verified;
    if (view === "future") return !m.verified;
    return true;
  });

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2">
        {[
          { key: "all", label: "Complete Timeline" },
          { key: "verified", label: "Milestones to Date" },
          { key: "future", label: "Future Horizon" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setView(tab.key as "all" | "verified" | "future")}
            className={cn(
              "rounded-xl border px-4 py-2 text-xs font-medium transition",
              view === tab.key
                ? "border-[#00D9FF]/50 bg-[#00D9FF]/15 text-[#F5F7FA]"
                : "border-white/10 bg-[#121820] text-[#929DAA] hover:text-[#F5F7FA]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="relative space-y-6 before:absolute before:bottom-2 before:left-4 before:top-2 before:w-px before:bg-white/10 sm:before:left-6">
        {items.map((item) => (
          <div key={item.id} className="relative pl-12 sm:pl-16">
            <span
              className={cn(
                "absolute left-2 top-6 flex h-5 w-5 items-center justify-center rounded-full border bg-[#0D0F12] sm:left-3.5",
                item.verified
                  ? "border-[#00D9FF] text-[#00D9FF]"
                  : "border-[#D6B46A] text-[#D6B46A]"
              )}
            >
              {item.verified ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : (
                <Compass className="h-3 w-3" />
              )}
            </span>

            <article className="glass-panel rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#00D9FF]">
                    {item.period}
                  </span>
                  <Badge variant={item.accent}>{item.category}</Badge>
                </div>
                <span className="font-mono text-[11px] text-[#929DAA]">
                  {item.verified ? "Milestone" : "Future Goal"}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-[#F5F7FA]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                {item.description}
              </p>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
