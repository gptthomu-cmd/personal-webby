"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function NowAndSetup() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"now" | "setup">("now");

  return (
    <section id="now" className="relative pb-20 pt-4 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInSection>
          <GlassCard interactive={false} className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="inline-flex rounded-full border border-white/[0.08] bg-white/[0.02] p-1">
                <button
                  type="button"
                  onClick={() => setTab("now")}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-medium transition",
                    tab === "now"
                      ? "bg-white/[0.1] text-[#F5F5F7]"
                      : "text-[#8E8E93] hover:text-[#F5F5F7]"
                  )}
                >
                  {t.lab.tabNow}
                </button>
                <button
                  type="button"
                  onClick={() => setTab("setup")}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-medium transition",
                    tab === "setup"
                      ? "bg-white/[0.1] text-[#F5F5F7]"
                      : "text-[#8E8E93] hover:text-[#F5F5F7]"
                  )}
                >
                  {t.lab.tabSetup}
                </button>
              </div>
              <span className="font-mono text-[11px] text-[#52525B]">
                THOMU // LOG
              </span>
            </div>

            {tab === "now" ? (
              <div className="mt-6 space-y-4">
                {t.lab.changelog.map((entry) => (
                  <div
                    key={entry.title}
                    className="flex flex-col gap-1 border-b border-white/[0.05] pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <span className="w-28 shrink-0 font-mono text-xs text-[#38BDF8]">
                      {entry.date}
                    </span>
                    <div>
                      <h3 className="text-sm font-medium text-[#F5F5F7]">
                        {entry.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
                        {entry.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {t.lab.setupShelf.map((group) => (
                  <div key={group.category} className="space-y-2.5">
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                      {group.category}
                    </h3>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="text-xs leading-relaxed text-[#8E8E93]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </FadeInSection>
      </div>
    </section>
  );
}
