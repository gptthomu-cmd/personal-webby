import { cn } from "@/lib/utils";
import { AccentColor } from "@/types/content";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accent?: AccentColor;
  className?: string;
}

const eyebrowColors: Record<AccentColor, string> = {
  cyan: "text-[#00D9FF] border-[#00D9FF]/25 bg-[#00D9FF]/8",
  teal: "text-[#00BFA6] border-[#00BFA6]/25 bg-[#00BFA6]/8",
  gold: "text-[#D6B46A] border-[#D6B46A]/25 bg-[#D6B46A]/8",
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  accent = "cyan",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em]",
            eyebrowColors[accent]
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-[#929DAA] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
