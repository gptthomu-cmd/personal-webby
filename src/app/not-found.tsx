"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GlassCard } from "@/components/ui/GlassCard";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-20">
      <GlassCard interactive={false} className="max-w-md p-8 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
          {t.notFound.eyebrow}
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-3xl">
          {t.notFound.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#8E8E93]">
          {t.notFound.description}
        </p>
        <div className="mt-7">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.06] px-5 py-2.5 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/50"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#38BDF8]" />
            {t.notFound.cta}
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
