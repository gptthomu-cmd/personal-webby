"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { AccentColor } from "@/types/content";

interface SpotlightCardProps {
  children: React.ReactNode;
  accent?: AccentColor;
  className?: string;
}

const glowColors: Record<AccentColor, string> = {
  cyan: "rgba(0, 217, 255, 0.14)",
  teal: "rgba(0, 191, 166, 0.14)",
  gold: "rgba(214, 180, 106, 0.14)",
};

export function SpotlightCard({
  children,
  accent = "cyan",
  className,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "glass-panel relative overflow-hidden rounded-2xl transition-colors duration-300 hover:border-white/20",
        className
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${glowColors[accent]}, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
