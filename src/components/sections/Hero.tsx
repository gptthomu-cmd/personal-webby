"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TopographicCanvas } from "@/components/ui/TopographicCanvas";

export function Hero() {
  const { locale, t } = useLanguage();
  const reduced = useReducedMotion();
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setIstTime("");
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between overflow-hidden border-b border-[rgba(244,241,234,0.10)] bg-[#0B0B0A]"
    >
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <TopographicCanvas />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 py-10 sm:px-8 sm:py-14">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8B82]">
          <span>00 / {locale === "ml" ? "നെടുമ്പുറത്ത് ഗ്രൂപ്പ്" : "NEDUMPURATH GROUP"}</span>
          <span className="text-[#D4A359]">THODUPUZHA, IN</span>
        </div>

        {/* Asymmetric 12-Column Split Hero */}
        <div className="my-auto grid grid-cols-1 items-end gap-8 py-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="overflow-hidden">
              <motion.h1
                initial={reduced ? false : { y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.94] tracking-[-0.03em] text-[#F4F1EA]"
              >
                {locale === "ml" ? "ജോർജ് എസ്. തോമസ്" : "George S. Thomas"}
              </motion.h1>
            </div>
            <div className="mt-4 overflow-hidden">
              <motion.p
                initial={reduced ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-mono text-xs uppercase tracking-[0.14em] text-[#D4A359] sm:text-sm"
              >
                {t.hero.subheadline}
              </motion.p>
            </div>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[rgba(244,241,234,0.12)] pt-5 lg:col-span-4 xl:col-span-3"
          >
            <p className="max-w-[62ch] text-base leading-relaxed text-[#F4F1EA]/90">
              {locale === "ml"
                ? t.hero.headline
                : "Managing Director at Nedumpurath Group—building EV charging infrastructure, self-hosted AI systems, and digital craft from Thodupuzha."}
            </p>
            <div className="mt-6 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.12em]">
              <a
                href="#ventures"
                className="border-b border-[#D4A359] pb-1 text-[#F4F1EA] transition hover:text-[#D4A359]"
              >
                {t.hero.primaryCta}
              </a>
              <a
                href="#contact"
                className="border-b border-[rgba(244,241,234,0.2)] pb-1 text-[#8E8B82] transition hover:border-[#F4F1EA] hover:text-[#F4F1EA]"
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(244,241,234,0.10)] pt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[#F4F1EA]">
              {istTime ? `IST ${istTime}` : "IST · ASIA/KOLKATA"}
            </span>
            <span aria-hidden="true">·</span>
            <span>9.8959° N, 76.7184° E</span>
          </div>

          <a
            href="#principles"
            className="inline-flex min-h-12 items-center gap-2 text-[#8E8B82] transition hover:text-[#D4A359]"
          >
            <span>{t.hero.scrollCue}</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
