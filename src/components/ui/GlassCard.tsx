"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
}

export function GlassCard({
  children,
  className,
  onClick,
  interactive = true,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, opacity: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [allowTilt, setAllowTilt] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setAllowTilt(finePointer && !reduced), 0);
    return () => clearTimeout(t);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpot({ x, y, opacity: 1 });

    if (allowTilt) {
      const nx = (x / rect.width - 0.5) * 2;
      const ny = (y / rect.height - 0.5) * 2;
      setTilt({
        rx: Number((-ny * 3).toFixed(2)),
        ry: Number((nx * 3).toFixed(2)),
      });
    }
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, opacity: 0 }));
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        allowTilt && interactive
          ? {
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease",
            }
          : { transition: "border-color 220ms ease" }
      }
      className={cn(
        "liquid-glass relative overflow-hidden rounded-2xl",
        interactive && "hover:border-white/[0.22]",
        onClick && "cursor-pointer",
        className
      )}
    >
      {interactive && (
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: spot.opacity,
            background: `radial-gradient(340px circle at ${spot.x}px ${spot.y}px, rgba(56, 189, 248, 0.11), transparent 70%)`,
          }}
          aria-hidden="true"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
