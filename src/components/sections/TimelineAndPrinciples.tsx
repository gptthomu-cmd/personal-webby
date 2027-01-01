"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function TimelineAndPrinciples() {
  const { locale, t } = useLanguage();
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const principles = [
    {
      num: "01",
      title: locale === "ml" ? "മനസ്സിൽ സ്വപ്നം" : "Dream in mind",
      note:
        locale === "ml"
          ? "ഒരു ആശയമോ സംവിധാനമോ നിർമ്മിക്കുന്നതിന് മുമ്പ് അതിന്റെ ദീർഘകാല രൂപം വ്യക്തമായി കാണുക."
          : "Formulate the long-term shape of a venture or system with architectural clarity before writing a line of code or pouring concrete.",
    },
    {
      num: "02",
      title: locale === "ml" ? "നിശ്ശബ്ദമായി അധ്വാനം" : "Work in silence",
      note:
        locale === "ml"
          ? "പ്രചാരണങ്ങൾക്ക് പിന്നാലെ പോകാതെ, സ്ഥിരതയോടെയും അച്ചടക്കത്തോടെയും ദിവസേന നിർമ്മാണത്തിൽ ശ്രദ്ധ കേന്ദ്രീകരിക്കുക."
          : "Execute quietly with daily discipline. Compound real operational work without chasing premature attention.",
    },
    {
      num: "03",
      title: locale === "ml" ? "ലക്ഷ്യബോധത്തോടെ നിർമ്മാണം" : "Build with purpose",
      note:
        locale === "ml"
          ? "യഥാർത്ഥ പ്രശ്നങ്ങൾ പരിഹരിക്കുന്ന ലളിതവും വിശ്വസനീയവുമായ സംവിധാനങ്ങൾ മാത്രം നിർമ്മിക്കുക."
          : "Keep infrastructure lean, modular, and resilient—choosing tools that solve concrete problems over speculative complexity.",
    },
    {
      num: "04",
      title: locale === "ml" ? "ഒരു പൈതൃകം ബാക്കിവെയ്ക്കുക" : "Leave a legacy",
      note:
        locale === "ml"
          ? "നെടുമ്പുറത്ത് പാരമ്പര്യത്തെ ആധുനിക അടിസ്ഥാന സൗകര്യങ്ങളിലൂടെയും സാങ്കേതികവിദ്യയിലൂടെയും മുന്നോട്ട് നയിക്കുക."
          : "Carry forward the Nedumpurath foundation in Thodupuzha by creating enduring infrastructure and digital assets that outlast trends.",
    },
  ];

  return (
    <section
      id="principles"
      className="border-b border-[rgba(244,241,234,0.10)] bg-[#0B0B0A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8B82]">
              02 / {locale === "ml" ? "പ്രവർത്തന തത്വം" : "OPERATING PRINCIPLE"}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] tracking-[-0.02em] text-[#F4F1EA]">
              {t.timeline.principlesTitle}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#8E8B82]">
            {t.hero.philosophy}
          </p>
        </div>

        <div className="border-t border-[rgba(244,241,234,0.10)]">
          {principles.map((item, idx) => {
            const isOpen = activeIdx === idx;
            return (
              <div
                key={item.num}
                onMouseEnter={() => setActiveIdx(idx)}
                className="border-b border-[rgba(244,241,234,0.10)] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-16 w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <div className="flex items-baseline gap-6 sm:gap-10">
                    <span
                      className={cn(
                        "font-mono text-xs tracking-[0.14em] transition-colors",
                        isOpen ? "text-[#D4A359]" : "text-[#8E8B82]"
                      )}
                    >
                      {item.num}
                    </span>
                    <span
                      className={cn(
                        "font-display text-2xl transition-colors sm:text-4xl",
                        isOpen ? "text-[#F4F1EA]" : "text-[#F4F1EA]/70"
                      )}
                    >
                      {item.title}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "font-mono text-xs transition-colors",
                      isOpen ? "text-[#D4A359]" : "text-[#8E8B82]"
                    )}
                  >
                    {isOpen ? "—" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-6 pl-10 text-base leading-relaxed text-[#8E8B82] sm:pl-14">
                        {item.note}
                      </p>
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
