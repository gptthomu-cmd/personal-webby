"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

type Discipline = "ALL" | "VIBE CODING" | "3D PRINTING" | "MOTION & VFX" | "HARDWARE";

const FILTERS: Discipline[] = [
  "ALL",
  "VIBE CODING",
  "3D PRINTING",
  "MOTION & VFX",
  "HARDWARE",
];

const LAB_ITEMS: Array<{
  year: string;
  project: string;
  discipline: Exclude<Discipline, "ALL">;
  status: string;
  summary: string;
}> = [
  {
    year: "2026",
    project: "THOMU Digital HQ (v2 Editorial)",
    discipline: "VIBE CODING",
    status: "LIVE",
    summary: "Next.js 16 App Router, bilingual EN/ML architecture, and Admin OS.",
  },
  {
    year: "2026",
    project: "nkt-fin-os Core Schema",
    discipline: "VIBE CODING",
    status: "PRIVATE",
    summary: "Double-entry accounting engine and Five Pockets cash-flow ledger.",
  },
  {
    year: "2026",
    project: "ThinkCentre M920q Inference Node",
    discipline: "HARDWARE",
    status: "ACTIVE",
    summary: "24/7 Ubuntu Server 24.04 LTS, Ollama, n8n, and WireGuard mesh.",
  },
  {
    year: "2026",
    project: "Custom Enclosure & Bracket Prints",
    discipline: "3D PRINTING",
    status: "PROTOTYPING",
    summary: "Functional PETG/PLA mounts, cable organizers, and desk hardware.",
  },
  {
    year: "2026",
    project: "Topographic Light-Field & Compositing",
    discipline: "MOTION & VFX",
    status: "ACTIVE",
    summary: "DaVinci Resolve, After Effects, Blender, and real-time 2D/WebGL shaders.",
  },
  {
    year: "2026",
    project: "OCPP Charge Hub Telemetry",
    discipline: "HARDWARE",
    status: "EXPLORING",
    summary: "90 kW CCS2 charger uptime monitoring and WhatsApp alert routing.",
  },
];

export function CreativeLab() {
  const { locale } = useLanguage();
  const [filter, setFilter] = useState<Discipline>("ALL");

  const visible =
    filter === "ALL"
      ? LAB_ITEMS
      : LAB_ITEMS.filter((item) => item.discipline === filter);

  return (
    <section
      id="lab"
      className="border-b border-[rgba(244,241,234,0.10)] bg-[#0B0B0A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8B82]">
              05 / {locale === "ml" ? "ക്രിയേറ്റീവ് ലാബ്" : "LAB & CRAFT INDEX"}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] tracking-[-0.02em] text-[#F4F1EA]">
              {locale === "ml" ? "പരീക്ഷണങ്ങളും നിർമ്മാണവും" : "Selected Craft & Experiments"}
            </h2>
          </div>

          {/* Minimal Horizontal Filter Bar with 1px Brass Underline */}
          <div className="flex flex-wrap gap-4 border-b border-[rgba(244,241,234,0.10)] pb-2">
            {FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={cn(
                    "min-h-12 border-b pb-2 font-mono text-[11px] uppercase tracking-[0.12em] transition",
                    active
                      ? "border-[#D4A359] text-[#D4A359]"
                      : "border-transparent text-[#8E8B82] hover:text-[#F4F1EA]"
                  )}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp Typographic Table / Index */}
        <div className="overflow-x-auto border-t border-[rgba(244,241,234,0.10)]">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[rgba(244,241,234,0.10)] font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]">
                <th className="py-4 pr-4 font-normal">Year</th>
                <th className="py-4 pr-4 font-normal">Project</th>
                <th className="py-4 pr-4 font-normal">Discipline</th>
                <th className="py-4 pr-4 font-normal">Notes</th>
                <th className="py-4 text-right font-normal">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(244,241,234,0.08)]">
              {visible.map((row) => (
                <tr
                  key={row.project}
                  className="transition-colors hover:bg-[#141412]"
                >
                  <td className="py-5 pr-4 font-mono text-xs text-[#8E8B82]">
                    {row.year}
                  </td>
                  <td className="py-5 pr-4 text-base font-medium text-[#F4F1EA]">
                    {row.project}
                  </td>
                  <td className="py-5 pr-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#D4A359]">
                    {row.discipline}
                  </td>
                  <td className="py-5 pr-4 text-sm text-[#8E8B82]">
                    {row.summary}
                  </td>
                  <td className="py-5 text-right font-mono text-[11px] uppercase tracking-[0.12em] text-[#F4F1EA]">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
