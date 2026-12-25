"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function FadeInSection({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function ChapterHeader({
  chapter,
  title,
  intro,
  className,
}: {
  chapter: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl space-y-3", className)}>
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
        {chapter}
      </p>
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
        {title}
      </h2>
      {intro && (
        <p className="text-sm leading-relaxed text-[#8E8E93] sm:text-base">
          {intro}
        </p>
      )}
    </div>
  );
}
