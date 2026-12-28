"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ReadingProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="sticky top-14 z-30 h-[2px] w-full bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "left" }}
        className="h-full w-full bg-gradient-to-r from-[#E2E8F0] via-[#38BDF8] to-[#14B8A6]"
      />
    </div>
  );
}
