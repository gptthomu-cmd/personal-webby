"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
  children,
}: PageHeaderProps) {
  const reduced = useReducedMotion();

  return (
    <header
      className={cn(
        "relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-24",
        className
      )}
    >
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#38BDF8]/8 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#38BDF8] backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F5F7]">
            {title}
          </h1>

          {description && (
            <p className="text-sm leading-relaxed text-[#8E8E93] sm:text-base">
              {description}
            </p>
          )}

          {!reduced && (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-24 origin-left bg-gradient-to-r from-[#38BDF8] to-transparent"
            />
          )}

          {children && <div className="pt-2">{children}</div>}
        </motion.div>
      </div>
    </header>
  );
}
