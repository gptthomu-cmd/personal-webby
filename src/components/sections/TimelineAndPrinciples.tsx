"use client";

import { useLanguage } from "@/context/LanguageContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { ChapterHeader, FadeInSection } from "@/components/ui/MotionPrimitives";

export function TimelineAndPrinciples() {
  const { t } = useLanguage();

  return (
    <section id="timeline" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
        {/* Milestones */}
        <div>
          <FadeInSection>
            <ChapterHeader
              chapter={t.timeline.chapter}
              title={t.timeline.title}
            />
          </FadeInSection>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.timeline.milestones.map((ms, idx) => (
              <FadeInSection key={ms.year} delay={idx * 0.05}>
                <GlassCard className="h-full p-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
                    {ms.year}
                  </span>
                  <h3 className="mt-3 text-base font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                    {ms.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
                    {ms.detail}
                  </p>
                </GlassCard>
              </FadeInSection>
            ))}
          </div>
        </div>

        {/* 3 Border-Separated Typographic Principles */}
        <FadeInSection>
          <div className="space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#52525B]">
              {t.timeline.principlesTitle}
            </p>
            <div className="grid gap-6 border-t border-white/[0.08] pt-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/[0.08]">
              {t.timeline.principles.map((p, idx) => (
                <div
                  key={p.index}
                  className={
                    idx === 0
                      ? "md:pr-8"
                      : idx === 1
                      ? "md:px-8"
                      : "md:pl-8"
                  }
                >
                  <span className="font-mono text-xs text-[#38BDF8]">
                    {p.index}
                  </span>
                  <h3 className="mt-2 text-base font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>
        {/* Roots & Legacy Tribute */}
        <FadeInSection>
          <GlassCard interactive={false} className="p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
              {t.roots.chapter}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
              {t.roots.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#8E8E93]">
              {t.roots.body}
            </p>
            <p className="mt-4 border-t border-white/[0.06] pt-4 font-mono text-xs text-[#E2E8F0]">
              {t.roots.tribute}
            </p>
          </GlassCard>
        </FadeInSection>
      </div>
    </section>
  );
}
