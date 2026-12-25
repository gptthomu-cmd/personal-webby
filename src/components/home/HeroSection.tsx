"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Compass, Layers, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { BorderTrail } from "@/components/motion/BorderTrail";
import { MagneticButton } from "@/components/motion/MagneticButton";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  // Animated identity keywords rotation
  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  // Interactive 3D wireframe + subtle background particles inside dedicated right stage
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles: Particle[] = Array.from({ length: 28 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.4 + 0.5,
      alpha: Math.random() * 0.35 + 0.12,
    }));

    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts: [number, number, number][] = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const edges: [number, number][] = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
      [5, 9], [11, 4], [10, 2], [7, 6], [1, 8],
    ];

    let angleX = 0.45;
    let angleY = 0.25;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle particles
      for (const p of particles) {
        if (!shouldReduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 217, 255, ${p.alpha})`;
        ctx.fill();
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.22;

      if (!shouldReduceMotion) {
        angleX += 0.0028 + pointerRef.current.y * 0.004;
        angleY += 0.004 + pointerRef.current.x * 0.004;
      }

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const projected = rawVerts.map(([x, y, z]) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const perspective = 4 / (4 - z2 * 0.35);
        return {
          x: cx + x1 * scale * perspective,
          y: cy + y2 * scale * perspective,
          z: z2,
        };
      });

      // Restrained orbital rings
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.95, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(20, 184, 166, 0.16)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.48, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(214, 179, 106, 0.18)";
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      for (const [a, b] of edges) {
        const pa = projected[a];
        const pb = projected[b];
        const depthAlpha = Math.max(0.14, Math.min(0.65, ((pa.z + pb.z) / 4 + 0.5) * 0.45));
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = `rgba(0, 217, 255, ${depthAlpha})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      for (const p of projected) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245, 247, 250, 0.8)";
        ctx.fill();
      }

      if (!shouldReduceMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [shouldReduceMotion]);

  const handleStagePointer = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current = { x: nx, y: ny };
  };

  const resetStagePointer = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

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

          {/* Right Column: Interactive 3D Geometric Stage */}
          <div className="lg:col-span-5">
            <div
              onMouseMove={handleStagePointer}
              onMouseLeave={resetStagePointer}
              className="glass-panel relative flex h-[340px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11161D]/70 sm:h-[420px]"
            >
              <canvas
                ref={canvasRef}
                className="h-full w-full"
                aria-label="Interactive 3D geometric system visual"
              />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0D0F12]/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-[#929DAA] backdrop-blur-md">
                <span>THOMU // SYSTEM CORE</span>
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
