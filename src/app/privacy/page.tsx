"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GlassCard } from "@/components/ui/GlassCard";

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#8E8E93] transition hover:text-[#38BDF8]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {t.privacyPage.backHome}
      </Link>

      <div className="mt-8 space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
          {t.privacyPage.eyebrow}
        </p>
        <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
          {t.privacyPage.title}
        </h1>
        <p className="font-mono text-xs text-[#52525B]">
          {t.privacyPage.lastUpdated}
        </p>
      </div>

      <div className="mt-10 space-y-4">
        {t.privacyPage.sections.map((section) => (
          <GlassCard key={section.heading} interactive={false} className="p-6">
            <h2 className="text-base font-semibold tracking-[-0.02em] text-[#F5F5F7]">
              {section.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
              {section.body}
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
