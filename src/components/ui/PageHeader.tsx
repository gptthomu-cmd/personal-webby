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
        "relative overflow-hidden border-b border-[rgba(244,241,234,0.10)] bg-[#0B0B0A] py-16 sm:py-24",
        className
      )}
    >
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl space-y-5"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A359]">
            {eyebrow}
          </p>

          <h1 className="font-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.96] tracking-[-0.03em] text-[#F4F1EA]">
            {title}
          </h1>

          {description && (
            <p className="max-w-[62ch] text-base leading-relaxed text-[#8E8B82] sm:text-lg">
              {description}
            </p>
          )}

          {children && <div className="pt-2">{children}</div>}
        </motion.div>
      </div>
    </header>
  );
}
