"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Compass, Layers, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { BorderTrail } from "@/components/motion/BorderTrail";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { AbstractVisual } from "@/components/ui/AbstractVisual";

const ThreeNetwork = dynamic(() => import("@/components/home/ThreeNetwork"), {
  ssr: false,
  loading: () => (
    <AbstractVisual
      pattern="nodes"
      accent="cyan"
      className="h-full w-full border-0"
    />
  ),
});

const ROTATING_ROLES = [
  "Entrepreneur",
  "Technology Builder",
  "AI Orchestrator",
  "Business Operator",
  "Digital Creator",
  "Investor",
  "Lifelong Learner",
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-white/[0.06] bg-[#0D0F12]">
      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-65" />

      {/* Restrained ambient lighting */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#14B8A6]/8 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-[#00D9FF]/8 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Identity, Positioning, Headline, Statement, CTAs */}
          <div className="space-y-7 lg:col-span-7">
            <div className="relative inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#11161D]/90 px-4 py-1.5 backdrop-blur-md">
              <BorderTrail size={46} duration={7} />
              <span className="h-2 w-2 rounded-full bg-[#00D9FF]" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#F5F7FA]">
                {SITE_CONFIG.brandName}
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span className="font-mono text-[11px] text-[#929DAA]">
                {SITE_CONFIG.fullName} · {SITE_CONFIG.location}
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
                Building Ideas.{" "}
                <span className="bg-gradient-to-r from-[#00D9FF] via-[#14B8A6] to-[#D6B36A] bg-clip-text text-transparent">
                  Creating Systems.
                </span>{" "}
                Shaping the Future.
              </h1>

              {/* Animated Identity Keywords */}
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-sm">
                <span className="text-[#929DAA]">Identity //</span>
                <div className="relative h-6 min-w-[200px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_ROLES[roleIndex]}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="inline-block font-semibold text-[#00D9FF]"
                    >
                      {ROTATING_ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[#929DAA] sm:text-lg">
              I build businesses, digital systems, AI-powered solutions and creative projects through technology, automation and long-term thinking.
            </p>

            {/* Concise Biography & Philosophy */}
            <p className="max-w-xl border-l-2 border-[#D6B36A]/50 pl-4 text-sm leading-relaxed text-[#929DAA]">
              <span className="font-medium text-[#F5F7FA]">
                &ldquo;{SITE_CONFIG.philosophy}&rdquo;
              </span>
            </p>

            {/* 3 Clear CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticButton>
                <Link
                  href="/my-world"
                  className="group inline-flex items-center gap-2 rounded-xl border border-[#00D9FF]/50 bg-[#00D9FF]/12 px-5 py-3 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00D9FF] hover:bg-[#00D9FF]/20"
                >
                  <Compass className="h-4 w-4 text-[#00D9FF]" />
                  Explore My World
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#151C24] px-5 py-3 text-sm font-medium text-[#F5F7FA] transition hover:border-[#D6B36A]/50"
                >
                  <Layers className="h-4 w-4 text-[#D6B36A]" />
                  View Projects
                </Link>
              </MagneticButton>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-transparent px-4 py-3 text-sm font-medium text-[#929DAA] transition hover:border-[#14B8A6]/40 hover:text-[#F5F7FA]"
              >
                <Mail className="h-4 w-4 text-[#14B8A6]" />
                Contact
              </Link>
            </div>
          </div>

          {/* Right Column: Lazy-Loaded Three.js 3D Network Stage */}
          <div className="lg:col-span-5">
            <div className="glass-panel relative flex h-[340px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11161D]/70 sm:h-[420px]">
              <ThreeNetwork />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0D0F12]/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-[#929DAA] backdrop-blur-md">
                <span>THOMU // 3D NETWORK CORE</span>
                <span className="text-[#14B8A6]">@{SITE_CONFIG.handle}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#intro"
        aria-label="Scroll to introduction"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[#929DAA] transition hover:text-[#00D9FF]"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
