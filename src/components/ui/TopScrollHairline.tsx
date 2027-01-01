"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export function TopScrollHairline() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[1px] bg-transparent"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "left" }}
        className="h-full w-full bg-[#D4A359]"
      />
    </div>
  );
}
