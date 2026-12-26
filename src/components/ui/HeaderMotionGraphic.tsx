"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const RapierHeaderCanvas = dynamic(
  () =>
    import("@/components/three/RapierHeaderCanvas").then(
      (mod) => mod.RapierHeaderCanvas
    ),
  { ssr: false }
);

/**
 * Architectural kinetic SVG motion graphic inspired by motion-primitives
 * and SVG beam patterns, tailored to the #050507 Liquid Glass aesthetic.
 */
export function HeaderMotionGraphic() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative hidden h-52 w-64 select-none items-center justify-center lg:flex"
    >
      {/* Subtle radial obsidian depth */}
      <div className="pointer-events-none absolute inset-4 rounded-full bg-white/[0.02] blur-2xl" />

      {/* Live @react-three/rapier physics canvas */}
      {!reduced && visible && (
        <div className="absolute inset-0 z-10">
          <RapierHeaderCanvas />
        </div>
      )}

      <svg
        viewBox="0 0 260 220"
        fill="none"
        className="pointer-events-none h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="beam-silver" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(226,232,240,0)" />
            <stop offset="50%" stopColor="rgba(226,232,240,0.55)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0)" />
          </linearGradient>
          <linearGradient id="beam-cyan" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(56,189,248,0)" />
            <stop offset="50%" stopColor="rgba(56,189,248,0.45)" />
            <stop offset="100%" stopColor="rgba(226,232,240,0)" />
          </linearGradient>
          <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(226,232,240,0.22)" />
            <stop offset="60%" stopColor="rgba(56,189,248,0.06)" />
            <stop offset="100%" stopColor="rgba(5,5,7,0)" />
          </radialGradient>
        </defs>

        {/* Ambient core glow */}
        <circle cx="130" cy="110" r="68" fill="url(#core-glow)" />

        {/* Static architectural hairline grid rings */}
        <circle
          cx="130"
          cy="110"
          r="92"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        <circle
          cx="130"
          cy="110"
          r="66"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {/* Rotating outer orbital arc */}
        <motion.g
          style={{ originX: "130px", originY: "110px" }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={
            reduced
              ? undefined
              : { duration: 36, repeat: Infinity, ease: "linear" }
          }
        >
          <circle
            cx="130"
            cy="110"
            r="92"
            stroke="url(#beam-silver)"
            strokeWidth="1.25"
            strokeDasharray="48 240"
            strokeLinecap="round"
          />
          <circle cx="222" cy="110" r="2" fill="#E2E8F0" fillOpacity="0.7" />
        </motion.g>

        {/* Counter-rotating inner orbital arc */}
        <motion.g
          style={{ originX: "130px", originY: "110px" }}
          animate={reduced ? undefined : { rotate: -360 }}
          transition={
            reduced
              ? undefined
              : { duration: 24, repeat: Infinity, ease: "linear" }
          }
        >
          <circle
            cx="130"
            cy="110"
            r="66"
            stroke="url(#beam-cyan)"
            strokeWidth="1.25"
            strokeDasharray="34 180"
            strokeLinecap="round"
          />
          <circle cx="64" cy="110" r="1.75" fill="#38BDF8" fillOpacity="0.65" />
        </motion.g>

        {/* Architectural bezier signal beams */}
        <path
          d="M 18 158 C 68 158, 86 110, 130 110 C 174 110, 192 62, 242 62"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
        <motion.path
          d="M 18 158 C 68 158, 86 110, 130 110 C 174 110, 192 62, 242 62"
          stroke="url(#beam-silver)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1, opacity: 0.5 } : { pathLength: 0.25, pathOffset: 0, opacity: 0.8 }}
          animate={
            reduced
              ? undefined
              : { pathOffset: [0, 1], opacity: [0.2, 0.85, 0.2] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
          }
        />

        <path
          d="M 18 62 C 68 62, 86 110, 130 110 C 174 110, 192 158, 242 158"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
        <motion.path
          d="M 18 62 C 68 62, 86 110, 130 110 C 174 110, 192 158, 242 158"
          stroke="url(#beam-cyan)"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1, opacity: 0.4 } : { pathLength: 0.22, pathOffset: 1, opacity: 0.7 }}
          animate={
            reduced
              ? undefined
              : { pathOffset: [1, 0], opacity: [0.15, 0.7, 0.15] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
          }
        />

        {/* Central faceted prism wireframe */}
        <motion.path
          d="M 130 72 L 162 110 L 130 148 L 98 110 Z"
          stroke="rgba(226,232,240,0.42)"
          strokeWidth="1.1"
          fill="rgba(255,255,255,0.02)"
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 130 72 L 130 148 M 98 110 L 162 110"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="0.9"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        />

        {/* Center node */}
        <motion.circle
          cx="130"
          cy="110"
          r="3.2"
          fill="#F5F5F7"
          animate={
            reduced
              ? undefined
              : { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
          }
        />

        {/* Corner precision reticles */}
        <path
          d="M 12 24 V 14 H 22 M 248 24 V 14 H 238 M 12 196 V 206 H 22 M 248 196 V 206 H 238"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
