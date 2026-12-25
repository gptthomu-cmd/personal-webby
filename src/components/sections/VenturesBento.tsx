"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, X, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { VentureItem } from "@/data/site-content";
import { GlassCard } from "@/components/ui/GlassCard";
import { ChapterHeader, FadeInSection } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function VenturesBento() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<VentureItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section id="ventures" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInSection>
          <ChapterHeader
            chapter={t.ventures.chapter}
            title={t.ventures.title}
            intro={t.ventures.intro}
          />
        </FadeInSection>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {t.ventures.items.map((item, idx) => (
            <FadeInSection
              key={item.id}
              delay={idx * 0.04}
              className={cn(item.featured && "md:col-span-2")}
            >
              <GlassCard
                onClick={() => setSelected(item)}
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E2E8F0]">
                      {item.featured && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                      )}
                      {item.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#52525B]">
                      {t.ventures.inspectLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="mt-4 flex items-center gap-2 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                    {item.featured && <Zap className="h-4 w-4 text-[#38BDF8]" />}
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
                    {item.description}
                  </p>

                  {item.specs && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-[#E2E8F0]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Direct Action Micro-Buttons */}
                <div
                  className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  {item.actions.map((act) => {
                    const isAnchor = act.href.startsWith("#");
                    return (
                      <a
                        key={act.label}
                        href={act.href}
                        target={isAnchor ? undefined : "_blank"}
                        rel={isAnchor ? undefined : "noopener noreferrer"}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#8E8E93] transition hover:border-[#38BDF8]/40 hover:text-[#F5F5F7]"
                      >
                        {act.label}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    );
                  })}
                </div>
              </GlassCard>
            </FadeInSection>
          ))}
        </div>
      </div>

      {/* Liquid Glass Slide-Over Detail Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={() => setSelected(null)}
        >
          <div
            className="liquid-glass flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-[#050507]/90 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8]">
                    {selected.badge}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                    {selected.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close detail drawer"
                  className="rounded-lg border border-white/[0.1] bg-white/[0.03] p-1.5 text-[#8E8E93] hover:text-[#F5F5F7]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                  {t.ventures.drawerOverview}
                </p>
                <p className="text-sm leading-relaxed text-[#8E8E93]">
                  {selected.details.overview}
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                  {t.ventures.drawerLocation}
                </p>
                <p className="flex items-start gap-2 text-sm text-[#F5F5F7]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{selected.details.location}</span>
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                  {t.ventures.drawerHighlights}
                </p>
                <ul className="space-y-2">
                  {selected.details.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-[#8E8E93]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
              {selected.actions.map((act) => {
                const isAnchor = act.href.startsWith("#");
                return (
                  <a
                    key={act.label}
                    href={act.href}
                    target={isAnchor ? undefined : "_blank"}
                    rel={isAnchor ? undefined : "noopener noreferrer"}
                    onClick={() => isAnchor && setSelected(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/50"
                  >
                    {act.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
