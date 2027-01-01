"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-[75dvh] items-center bg-[#0B0B0A] px-4 py-20 sm:px-8">
      <div className="mx-auto w-full max-w-5xl border-t border-b border-[rgba(244,241,234,0.10)] py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4A359]">
          {t.notFound.eyebrow}
        </p>
        <h1 className="font-display mt-4 text-[clamp(3rem,8vw,6.5rem)] leading-[0.94] tracking-[-0.03em] text-[#F4F1EA]">
          {t.notFound.title}
        </h1>
        <p className="mt-6 max-w-xl text-base text-[#8E8B82]">
          {t.notFound.description}
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center border border-[rgba(244,241,234,0.2)] px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F1EA] transition hover:border-[#D4A359] hover:text-[#D4A359]"
          >
            {t.notFound.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
