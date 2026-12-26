"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Badge } from "@/components/ui/Badge";

export interface ThreadSection {
  number: string;
  title: string;
  accent: "cyan" | "teal" | "gold";
  content: string[];
}

export function OneThreadTimeline({
  sections,
}: {
  sections: ThreadSection[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 75%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={containerRef} className="relative pl-8 sm:pl-12">
      {/* Static hairline track */}
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-3 top-4 w-px bg-white/[0.07] sm:left-4"
      />

      {/* Continuous "One Thread" scroll-linked beam */}
      <motion.div
        aria-hidden="true"
        style={
          reduced
            ? undefined
            : { scaleY: smoothProgress, transformOrigin: "top" }
        }
        className="absolute bottom-4 left-3 top-4 w-px bg-gradient-to-b from-[#E2E8F0] via-[#38BDF8] to-[#14B8A6] shadow-[0_0_12px_rgba(56,189,248,0.45)] sm:left-4"
      />

      <div className="space-y-8">
        {sections.map((section, index) => (
          <motion.article
            key={section.number}
            initial={reduced ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: Math.min(index * 0.04, 0.2),
              ease: [0.22, 1, 0.36, 1],
            }}
            onPointerMove={handlePointerMove}
            className="liquid-glass group relative rounded-2xl p-6 transition-colors duration-300 hover:border-white/[0.2] sm:p-8"
          >
            {/* Cursor spotlight radial aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(56, 189, 248, 0.08), transparent 60%)",
              }}
            />

            {/* Thread node checkpoint */}
            <motion.span
              aria-hidden="true"
              initial={reduced ? false : { scale: 0.6, opacity: 0.4 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -left-[25px] top-8 flex h-3 w-3 items-center justify-center rounded-full border border-[#38BDF8]/60 bg-[#050507] shadow-[0_0_10px_rgba(56,189,248,0.4)] sm:-left-[37px]"
            >
              <span className="h-1 w-1 rounded-full bg-[#E2E8F0]" />
            </motion.span>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-3 overflow-hidden">
                <Badge variant={section.accent}>{section.number}</Badge>
                <motion.h2
                  initial={reduced ? false : { y: "100%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F7]"
                >
                  {section.title}
                </motion.h2>
              </div>

              <div className="mt-4 space-y-3 text-base leading-relaxed text-[#8E8E93]">
                {section.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
