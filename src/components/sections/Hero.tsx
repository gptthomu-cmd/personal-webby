"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function Hero() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-[92dvh] flex-col items-center justify-center px-4 py-20 text-center sm:px-6"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl space-y-6"
      >
        {/* Eyebrow Pill */}
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E8E93] backdrop-blur-xl sm:text-[11px] sm:tracking-[0.22em]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
          <span className="break-words">{t.hero.eyebrow}</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-[clamp(2.1rem,5.2vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7]">
          {t.hero.headline}
        </h1>

        {/* Subheadline */}
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#8E8E93] sm:text-lg">
          {t.hero.subheadline}
        </p>

        {/* Philosophy Tagline */}
        <p className="font-mono text-xs tracking-wide text-[#52525B] sm:text-sm">
          {t.hero.philosophy}
        </p>

        {/* Two Glass Pill CTAs (48px+ touch target + magnetic spring) */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <MagneticButton>
            <Link
              href="#ventures"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/[0.18] bg-white/[0.08] px-6 py-3 text-sm font-medium text-[#F5F5F7] backdrop-blur-xl transition hover:border-[#38BDF8]/60 hover:bg-white/[0.12]"
            >
              {t.hero.primaryCta}
              <ArrowDownRight className="h-4 w-4 text-[#38BDF8]" />
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="#systems"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#8E8E93] backdrop-blur-xl transition hover:border-white/[0.2] hover:text-[#F5F5F7]"
            >
              {t.hero.secondaryCta}
            </Link>
          </MagneticButton>
        </div>
      </motion.div>

      {/* Minimal vertical hairline scroll cue */}
      <a
        href="#ventures"
        aria-label="Scroll to Ventures"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#52525B] transition hover:text-[#8E8E93]"
      >
        <span className="font-mono text-[9px] tracking-[0.25em]">
          {t.hero.scrollCue}
        </span>
        <span className="h-7 w-px bg-gradient-to-b from-[#38BDF8]/60 to-transparent" />
      </a>
    </section>
  );
}
