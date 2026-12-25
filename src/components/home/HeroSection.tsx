"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Compass, Layers, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { BorderTrail } from "@/components/motion/BorderTrail";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TextScramble } from "@/components/motion/TextScramble";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 40 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Subtle particles
    const particleCount = 38;
    const particles: Particle[] = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.6,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    // 3D wireframe icosahedron-like vertices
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

    let angleX = 0.4;
    let angleY = 0.2;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle particles
      for (const p of particles) {
        if (!prefersReduced) {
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

      // Draw abstract 3D geometric core on right side (or centered on mobile)
      const cx = width >= 1024 ? width * 0.74 : width * 0.5;
      const cy = width >= 1024 ? height * 0.48 : height * 0.34;
      const scale = Math.min(width, height) * (width >= 1024 ? 0.17 : 0.14);

      if (!prefersReduced) {
        angleX += 0.0025;
        angleY += 0.0038;
      }

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const projected = rawVerts.map(([x, y, z]) => {
        // Rotate Y
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        // Rotate X
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const perspective = 4 / (4 - z2 * 0.35);
        return {
          x: cx + x1 * scale * perspective,
          y: cy + y2 * scale * perspective,
          z: z2,
        };
      });

      // Outer orbital rings
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 2.1, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 191, 166, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.6, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(214, 180, 106, 0.14)";
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Edges
      for (const [a, b] of edges) {
        const pa = projected[a];
        const pb = projected[b];
        const depthAlpha = Math.max(0.12, Math.min(0.65, ((pa.z + pb.z) / 4 + 0.5) * 0.45));
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = `rgba(0, 217, 255, ${depthAlpha})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Vertices
      for (const p of projected) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245, 247, 250, 0.75)";
        ctx.fill();
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-white/[0.06] bg-[#0D0F12]"
    >
      {/* Background architectural grid */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />

      {/* Interactive mouse-reactive radial spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(620px circle at ${mousePos.x}% ${mousePos.y}%, rgba(0, 217, 255, 0.09), transparent 65%)`,
        }}
      />

      {/* Ambient corner glows */}
      <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#00BFA6]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-[#D6B46A]/8 blur-[130px]" />

      {/* 3D Wireframe + Particles Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-3xl space-y-8">
          {/* Identity Eyebrow */}
          <div className="relative inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#121820]/85 px-4 py-1.5 backdrop-blur-md">
            <BorderTrail size={48} duration={7} />
            <span className="h-2 w-2 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#F5F7FA]">
              {SITE_CONFIG.brandName}
            </span>
            <span className="h-3 w-px bg-white/15" />
            <span className="font-mono text-[11px] text-[#929DAA]">
              {SITE_CONFIG.fullName} · {SITE_CONFIG.location}
            </span>
          </div>

          {/* Primary Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-[#F5F7FA] sm:text-6xl lg:text-[4.15rem] lg:leading-[1.06]">
              Building Ideas.{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] via-[#00BFA6] to-[#D6B46A] bg-clip-text text-transparent">
                Creating Systems.
              </span>{" "}
              Shaping the Future.
            </h1>

            <p className="font-mono text-sm tracking-wide text-[#00D9FF] sm:text-base">
              <TextScramble text={SITE_CONFIG.heroSubheadline} />
            </p>
          </div>

          {/* Supporting Narrative */}
          <p className="max-w-2xl text-base leading-relaxed text-[#929DAA] sm:text-lg">
            {SITE_CONFIG.heroDescription} Focused on AI orchestration, system architecture,
            automation, and meaningful long-term assets—guided by a simple standard:{" "}
            <span className="text-[#F5F7FA]">
              &ldquo;{SITE_CONFIG.philosophy}&rdquo;
            </span>
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton>
              <Link
                href="/my-world"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-[#00D9FF]/50 bg-[#00D9FF]/15 px-6 py-3.5 text-sm font-medium text-[#F5F7FA] shadow-[0_0_25px_rgba(0,217,255,0.14)] transition hover:border-[#00D9FF] hover:bg-[#00D9FF]/25"
              >
                <Compass className="h-4 w-4 text-[#00D9FF]" />
                Explore My World
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#121820]/90 px-6 py-3.5 text-sm font-medium text-[#F5F7FA] transition hover:border-[#D6B46A]/50 hover:bg-[#171E26]"
              >
                <Layers className="h-4 w-4 text-[#D6B46A]" />
                View My Projects
              </Link>
            </MagneticButton>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-medium text-[#929DAA] transition hover:text-[#00BFA6]"
            >
              <Mail className="h-4 w-4" />
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#intro"
        aria-label="Scroll to introduction"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#929DAA] transition hover:text-[#00D9FF]"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
