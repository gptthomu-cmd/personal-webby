"use client";

import { useLanguage } from "@/context/LanguageContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { ChapterHeader, FadeInSection } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function SystemsGrid() {
  const { t } = useLanguage();

  return (
    <section id="systems" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInSection>
          <ChapterHeader
            chapter={t.systems.chapter}
            title={t.systems.title}
            intro={t.systems.intro}
          />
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
