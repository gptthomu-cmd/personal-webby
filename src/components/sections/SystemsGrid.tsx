"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function SystemsGrid() {
  const { locale } = useLanguage();
  const reduced = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number>(0);

  const systems = [
    {
      index: "01",
      name:
        locale === "ml"
          ? "പ്രൈവറ്റ് ഫിനാൻഷ്യൽ OS (nkt-fin-os)"
          : "Private Financial OS (nkt-fin-os)",
      status: "PRIVATE",
      summary:
        locale === "ml"
          ? "ഡബിൾ-എൻട്രി ലെഡ്ജറുകൾ, ഫൈവ് പോക്കറ്റ്സ് ക്യാഷ്-ഫ്ലോ, AI CFO വർക്ക്ഫ്ലോകൾ."
          : "Self-hosted double-entry ledger, Five Pockets cash-flow architecture, Safe-to-Spend calculations, and human-in-the-loop AI CFO workflows.",
      stack: ["PostgreSQL", "Double-Entry Ledger", "Next.js", "Python", "Tailscale"],
      notes:
        "Strictly air-gapped from public website databases. Requires explicit human sign-off for any ledger mutation or reconciliation batch.",
    },
    {
      index: "02",
      name:
        locale === "ml"
          ? "സെക്കൻഡ് ബ്രെയിൻ (MY_AI_OS)"
          : "Second Brain (MY_AI_OS)",
      status: "ACTIVE",
      summary:
        locale === "ml"
          ? "ഒബ്സിഡിയൻ മാർക്ക്ഡൗൺ വോൾട്ട്, ഓട്ടോമേറ്റഡ് ഇൻജഷൻ, RAG നോളജ് ഗ്രാഫ്."
          : "Obsidian Markdown vault paired with automated document ingestion pipelines and a private RAG knowledge graph.",
      stack: ["Obsidian", "Markdown", "Ollama", "Vector Index", "n8n"],
      notes:
        "Structures long-term research, venture playbooks, and technical notes into queryable context for private local models.",
    },
    {
      index: "03",
      name:
        locale === "ml"
          ? "ഹോംലാബ് & ലോക്കൽ ഇൻഫറൻസ് നോഡ്"
          : "Homelab & Local Inference Node",
      status: "ACTIVE",
      summary:
        locale === "ml"
          ? "ടെയിൽസ്‌കെയിൽ / വയർഗാർഡ് വഴി സുരക്ഷിതമാക്കിയ Lenovo ThinkCentre M920q ഉബുണ്ടു സെർവർ."
          : "Bare-metal Lenovo ThinkCentre M920q running Ubuntu Server 24.04 LTS, Docker, Ollama, Open WebUI, n8n, and ERPNext sync over Tailscale / WireGuard.",
      stack: ["Ubuntu 24.04 LTS", "Docker", "Ollama", "Open WebUI", "n8n", "WireGuard"],
      notes:
        "Zero public port forwarding. Accessible strictly inside the private zero-trust mesh while the public Vercel site remains 100% independent.",
    },
  ];

  return (
    <section
      id="systems"
      className="border-b border-[rgba(244,241,234,0.10)] bg-[#0B0B0A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8B82]">
              04 / {locale === "ml" ? "സിസ്റ്റംസ് ആർക്കിടെക്ചർ" : "SYSTEMS & HOMELAB"}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] tracking-[-0.02em] text-[#F4F1EA]">
              {locale === "ml" ? "സാങ്കേതിക സംവിധാനങ്ങൾ" : "Architecture Explorer"}
            </h2>
          </div>

          <Link
            href="/projects"
            className="border-b border-[rgba(244,241,234,0.2)] pb-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F4F1EA] transition hover:border-[#D4A359] hover:text-[#D4A359]"
          >
            {locale === "ml" ? "എല്ലാ പ്രോജക്റ്റുകളും" : "View Full Portfolio →"}
          </Link>
        </div>

        <div className="border-t border-[rgba(244,241,234,0.10)]">
          {systems.map((sys, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={sys.index}
                className="border-b border-[rgba(244,241,234,0.10)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-16 w-full flex-wrap items-center justify-between gap-4 py-6 text-left"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span
                      className={cn(
                        "font-mono text-xs tracking-[0.14em]",
                        isOpen ? "text-[#D4A359]" : "text-[#8E8B82]"
                      )}
                    >
                      {sys.index}
                    </span>
                    <span className="font-display text-2xl text-[#F4F1EA] sm:text-3xl">
                      {sys.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span
                      className={
                        sys.status === "ACTIVE"
                          ? "text-[#D4A359]"
                          : "text-[#8E8B82]"
                      }
                    >
                      [{sys.status}]
                    </span>
                    <span className="text-[#8E8B82]">{isOpen ? "—" : "+"}</span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 pl-10 sm:grid-cols-12 sm:pl-14">
                        <div className="space-y-3 sm:col-span-7">
                          <p className="max-w-[62ch] text-base leading-relaxed text-[#8E8B82]">
                            {sys.summary}
                          </p>
                          <p className="max-w-[62ch] text-sm text-[#8E8B82]/80">
                            {sys.notes}
                          </p>
                        </div>
                        <div className="sm:col-span-5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8B82]">
                            Stack &amp; Boundary
                          </p>
                          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-[#F4F1EA]">
                            {sys.stack.map((tech) => (
                              <span key={tech}>· {tech}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
