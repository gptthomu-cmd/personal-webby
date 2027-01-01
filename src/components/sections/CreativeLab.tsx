"use client";

import { useLanguage } from "@/context/LanguageContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { ChapterHeader, FadeInSection } from "@/components/ui/MotionPrimitives";

export function CreativeLab() {
  const { t } = useLanguage();

  return (
    <section id="lab" className="relative pt-20 pb-8 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInSection>
          <ChapterHeader
            chapter={t.lab.chapter}
            title={t.lab.title}
            intro={t.lab.intro}
          />
        </FadeInSection>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {t.lab.cards.map((card, idx) => (
            <FadeInSection key={card.title} delay={idx * 0.05}>
              <GlassCard className="flex h-full flex-col justify-between p-6">
                <div>
                  <h3 className="text-base font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
                    {card.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                  {card.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-[#8E8E93]"
                    >
                      {tool}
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
