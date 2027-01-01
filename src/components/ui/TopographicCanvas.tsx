"use client";

import { useEffect, useRef } from "react";

/**
 * Full-bleed cursor-reactive topographic light-field canvas in muted obsidian/brass.
 * Automatically pauses off-screen and falls back to static hairlines on mobile or reduced motion.
 */
export function TopographicCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    if (reduced || isMobile) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.65, y: 0.45, tx: 0.65, ty: 0.45 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / Math.max(1, window.innerWidth);
      pointer.ty = e.clientY / Math.max(1, window.innerHeight);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let time = 0;
    const render = () => {
      if (visible) {
        time += 0.008;
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;

        ctx.clearRect(0, 0, width, height);

        const cx = pointer.x * width;
        const cy = pointer.y * height;

        // Subtle warm brass radial aura
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.55);
        grad.addColorStop(0, "rgba(212, 163, 89, 0.08)");
        grad.addColorStop(0.45, "rgba(244, 241, 234, 0.025)");
        grad.addColorStop(1, "rgba(11, 11, 10, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Topographic contour lines
        const lines = 11;
        ctx.lineWidth = 1;
        for (let i = 0; i < lines; i++) {
          const baseY = (height / (lines + 1)) * (i + 1);
          ctx.beginPath();
          ctx.strokeStyle =
            i % 3 === 0
              ? "rgba(212, 163, 89, 0.09)"
              : "rgba(244, 241, 234, 0.045)";

          for (let x = 0; x <= width; x += 28) {
            const dx = (x - cx) / Math.max(1, width);
            const dy = (baseY - cy) / Math.max(1, height);
            const dist = Math.hypot(dx, dy);
            const pull = Math.exp(-dist * 4.2) * 34;
            const wave =
              Math.sin(x * 0.004 + time + i * 0.55) * 14 +
              Math.cos(x * 0.002 - time * 0.7 + i) * 8;
            const y = baseY + wave - pull * Math.sign(dy || 1);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
