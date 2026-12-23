import { cn } from "@/lib/utils";
import { AccentColor } from "@/types/content";

interface BadgeProps {
  children: React.ReactNode;
  variant?: AccentColor | "neutral";
  className?: string;
}

const variantClasses: Record<AccentColor | "neutral", string> = {
  cyan: "border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#00D9FF]",
  teal: "border-[#00BFA6]/30 bg-[#00BFA6]/10 text-[#00BFA6]",
  gold: "border-[#D6B46A]/30 bg-[#D6B46A]/10 text-[#D6B46A]",
  neutral: "border-white/10 bg-white/[0.04] text-[#929DAA]",
};

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
