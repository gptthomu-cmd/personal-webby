"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { ChapterHeader, FadeInSection } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function SystemsGrid() {
  const { t } = useLanguage();

  return (
    <section id="systems" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <ChapterHeader
              chapter={t.systems.chapter}
              title={t.systems.title}
              intro={t.systems.intro}
            />
            <div className="flex flex-wrap gap-2">
              <Link
                href="/projects"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 font-mono text-xs text-[#F5F5F7] transition hover:border-[#38BDF8]/50"
              >
                {t.systems.allProjectsCta}
                <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" />
              </Link>
              <Link
                href="/ai-ecosystem"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2 font-mono text-xs text-[#8E8E93] transition hover:border-white/20 hover:text-[#F5F5F7]"
              >
                {t.systems.aiCoreCta}
              </Link>
            </div>
          </div>
        </FadeInSection>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {t.systems.items.map((item, idx) => (
            <FadeInSection key={item.id} delay={idx * 0.05}>
              <GlassCard className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E2E8F0]">
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          item.status === "ACTIVE"
                            ? "bg-[#38BDF8]"
                            : item.status === "BUILDING" || item.status === "IN PROGRESS"
                            ? "bg-[#E2E8F0]"
                            : "bg-[#52525B]"
                        )}
                      />
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-[#8E8E93]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
