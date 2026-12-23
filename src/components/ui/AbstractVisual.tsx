import { cn } from "@/lib/utils";
import { AccentColor } from "@/types/content";

interface AbstractVisualProps {
  pattern: "grid" | "orbital" | "nodes" | "waves" | "matrix" | "prism";
  accent?: AccentColor;
  className?: string;
  label?: string;
}

const accentHex: Record<AccentColor, string> = {
  cyan: "#00D9FF",
  teal: "#00BFA6",
  gold: "#D6B46A",
};

export function AbstractVisual({
  pattern,
  accent = "cyan",
  className,
  label,
}: AbstractVisualProps) {
  const color = accentHex[accent];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/[0.06] bg-[#0D0F12]",
        className
      )}
      aria-hidden="true"
    >
      {/* Ambient radial glow */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: color }}
      />
      <div
        className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: color }}
      />

      <svg
        viewBox="0 0 400 220"
        className="h-full w-full object-cover opacity-85"
        fill="none"
      >
        <defs>
          <linearGradient id={`grad-${pattern}-${accent}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.65" />
            <stop offset="100%" stopColor={color} stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {pattern === "orbital" && (
          <g>
            <circle cx="200" cy="110" r="82" stroke={color} strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="200" cy="110" r="56" stroke={color} strokeOpacity="0.35" strokeDasharray="4 6" strokeWidth="1.2" />
            <circle cx="200" cy="110" r="28" stroke={color} strokeOpacity="0.65" strokeWidth="1.5" />
            <circle cx="200" cy="110" r="6" fill={color} />
            <circle cx="256" cy="110" r="4" fill={color} fillOpacity="0.8" />
            <circle cx="148" cy="54" r="3" fill={color} fillOpacity="0.6" />
            <line x1="60" y1="110" x2="340" y2="110" stroke={color} strokeOpacity="0.1" />
            <line x1="200" y1="20" x2="200" y2="200" stroke={color} strokeOpacity="0.1" />
          </g>
        )}

        {pattern === "nodes" && (
          <g>
            <line x1="80" y1="65" x2="195" y2="110" stroke={color} strokeOpacity="0.35" strokeWidth="1.2" />
            <line x1="195" y1="110" x2="315" y2="60" stroke={color} strokeOpacity="0.35" strokeWidth="1.2" />
            <line x1="195" y1="110" x2="295" y2="165" stroke={color} strokeOpacity="0.35" strokeWidth="1.2" />
            <line x1="80" y1="65" x2="110" y2="165" stroke={color} strokeOpacity="0.2" strokeWidth="1" />
            <line x1="110" y1="165" x2="195" y2="110" stroke={color} strokeOpacity="0.3" strokeWidth="1.2" />
            <circle cx="80" cy="65" r="5" fill={color} fillOpacity="0.7" />
            <circle cx="195" cy="110" r="8" fill={color} />
            <circle cx="195" cy="110" r="18" stroke={color} strokeOpacity="0.3" />
            <circle cx="315" cy="60" r="5" fill={color} fillOpacity="0.75" />
            <circle cx="295" cy="165" r="4" fill={color} fillOpacity="0.6" />
            <circle cx="110" cy="165" r="4" fill={color} fillOpacity="0.6" />
          </g>
        )}

        {pattern === "waves" && (
          <g>
            <path d="M0 120 Q 100 50, 200 120 T 400 120" stroke={color} strokeOpacity="0.55" strokeWidth="1.6" />
            <path d="M0 140 Q 100 70, 200 140 T 400 140" stroke={color} strokeOpacity="0.32" strokeWidth="1.2" />
            <path d="M0 100 Q 100 30, 200 100 T 400 100" stroke={color} strokeOpacity="0.22" strokeWidth="1" />
            <path d="M0 160 Q 100 90, 200 160 T 400 160" stroke={color} strokeOpacity="0.15" strokeWidth="1" />
          </g>
        )}

        {pattern === "prism" && (
          <g>
            <polygon
              points="200,32 300,170 100,170"
              stroke={color}
              strokeOpacity="0.45"
              strokeWidth="1.4"
              fill={`url(#grad-${pattern}-${accent})`}
            />
            <polygon
              points="200,64 265,156 135,156"
              stroke={color}
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <line x1="200" y1="32" x2="200" y2="170" stroke={color} strokeOpacity="0.25" />
          </g>
        )}

        {pattern === "matrix" && (
          <g>
            {Array.from({ length: 7 }).map((_, col) =>
              Array.from({ length: 4 }).map((__, row) => {
                const active = (col + row) % 3 === 0;
                return (
                  <rect
                    key={`${col}-${row}`}
                    x={68 + col * 42}
                    y={44 + row * 38}
                    width="18"
                    height="18"
                    rx="4"
                    stroke={color}
                    strokeOpacity={active ? 0.6 : 0.16}
                    fill={active ? color : "transparent"}
                    fillOpacity={active ? 0.18 : 0}
                  />
                );
              })
            )}
          </g>
        )}

        {pattern === "grid" && (
          <g>
            <rect x="65" y="40" width="270" height="140" rx="10" stroke={color} strokeOpacity="0.22" />
            <line x1="65" y1="86" x2="335" y2="86" stroke={color} strokeOpacity="0.16" />
            <line x1="65" y1="134" x2="335" y2="134" stroke={color} strokeOpacity="0.16" />
            <line x1="155" y1="40" x2="155" y2="180" stroke={color} strokeOpacity="0.16" />
            <line x1="245" y1="40" x2="245" y2="180" stroke={color} strokeOpacity="0.16" />
            <rect x="165" y="96" width="70" height="28" rx="4" fill={color} fillOpacity="0.2" stroke={color} strokeOpacity="0.6" />
          </g>
        )}
      </svg>

      {label && (
        <div className="absolute bottom-3 left-3 rounded-md border border-white/10 bg-[#0D0F12]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#929DAA] backdrop-blur-md">
          {label}
        </div>
      )}
    </div>
  );
}
