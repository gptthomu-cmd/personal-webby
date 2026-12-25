"use client";

import { RotateCcw } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-20">
      <GlassCard interactive={false} className="max-w-md p-8 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
          RUNTIME RECOVERY
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#F5F5F7]">
          Something interrupted the view.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#8E8E93]">
          An unexpected rendering error occurred. You can safely reset this view below.
        </p>
        <div className="mt-7">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.06] px-5 py-2.5 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/50"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#38BDF8]" />
            Try Again
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
