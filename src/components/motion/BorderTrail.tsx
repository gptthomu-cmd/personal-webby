"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BorderTrailProps {
  className?: string;
  size?: number;
  duration?: number;
}

export function BorderTrail({
  className,
  size = 80,
  duration = 6,
}: BorderTrailProps) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
      style={{ border: "1px solid transparent" }}
      aria-hidden="true"
    >
      <motion.div
        className={cn(
          "absolute aspect-square bg-gradient-to-l from-[#00D9FF] via-[#00BFA6] to-transparent",
          className
        )}
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
        }}
        animate={{ offsetDistance: ["0%", "100%"] }}
        transition={{
          repeat: Infinity,
          duration,
          ease: "linear",
        }}
      />
    </div>
  );
}
