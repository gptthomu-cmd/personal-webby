import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Layers } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Digital Legacy & Philosophy",
  description:
    "THOMU's guiding philosophy, 11 working principles, and long-term Digital Legacy map uniting businesses, technology systems, and creative assets.",
  alternates: { canonical: "/legacy" },
};

const ELEVEN_PRINCIPLES = [
  "Long-term thinking",
  "Systems over scattered activities",
  "Consistency over temporary motivation",
  "Financial discipline",
  "Continuous learning",
  "Technology as leverage",
  "Responsible entrepreneurship",
  "Privacy and security",
  "Building meaningful assets",
  "Practical execution",
  "Creative experimentation",
];

const LEGACY_PILLARS = [
  { title: "Businesses", detail: "Nedumpurath Group (NKT Group), NKT Charge Hub, Nedumpurath Towers, NKT Vessels House.", href: "/ventures", badge: "Real-World Assets" },
  { title: "Technology Systems", detail: "THOMU Life OS, My_AI_OS, nkt-fin-os, and modular automation pipelines.", href: "/projects", badge: "Systems" },
  { title: "Intellectual Property", detail: "Original architectures, workflows, and digital product blueprints.", href: "/ideas", badge: "IP & Concepts" },
  { title: "Knowledge Assets", detail: "THOMU Second Brain, structured research, and lifelong learning.", href: "/learning", badge: "Second Brain" },
  { title: "Creative Work", detail: "Video editing, VFX, visual storytelling, and 3D design.", href: "/creator", badge: "Studio" },
  { title: "Digital Infrastructure", detail: "24/7 Ubuntu Server homelab, zero-trust networking, and local AI.", href: "/lab", badge: "Self-Hosted" },
  { title: "Personal Brand", detail: "THOMU (George S. Thomas) unified public headquarters.", href: "/identity", badge: "Identity" },
  { title: "Long-Term Projects", detail: "Compounding initiatives designed for 5–10+ year horizons.", href: "/timeline", badge: "Horizon" },
];

export default function LegacyPage() {
  return (
    <div className="min-h-screen py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
        <SectionHeader
          eyebrow="Long-Term Vision"
          title="Digital Legacy & Philosophy"
          description={SITE_CONFIG.philosophy}
          accent="gold"
        />

        {/* 4-Stage Philosophy Strip */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.philosophySteps.map((step) => (
            <div key={step.step} className="liquid-glass rounded-2xl p-6">
              <span className="font-mono text-xs text-[#D6B36A]">
                {step.step}
              </span>
              <h2 className="mt-2 text-lg font-semibold text-[#F5F5F7]">
                {step.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#8E8E93]">
                {step.description}
              </p>
            </div>
          ))}
        </section>

        {/* 11 Working Principles */}
        <section className="liquid-glass rounded-2xl p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
            Core Operating Code
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#F5F5F7]">
            11 Working Principles
          </h2>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {ELEVEN_PRINCIPLES.map((p, idx) => (
              <span
                key={p}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#050507]/60 px-3.5 py-1.5 text-xs text-[#F5F5F7]"
              >
                <span className="font-mono text-[10px] text-[#38BDF8]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {p}
              </span>
            ))}
          </div>
        </section>

        {/* Visual Legacy Asset Map */}
        <section className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14B8A6]">
                Connected Asset Map
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#F5F5F7]">
                Eight Pillars of Long-Term Value
              </h2>
            </div>
            <Link
              href="/universe"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#38BDF8] hover:underline"
            >
              <Compass className="h-3.5 w-3.5" />
              Open 3D Universe
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEGACY_PILLARS.map((pillar) => (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="liquid-glass group flex flex-col justify-between rounded-2xl p-5 transition hover:border-white/[0.22]"
              >
                <div>
                  <Badge variant="neutral">{pillar.badge}</Badge>
                  <h3 className="mt-3 text-base font-semibold text-[#F5F5F7] group-hover:text-[#38BDF8]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E93]">
                    {pillar.detail}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 font-mono text-[11px] text-[#38BDF8]">
                  <Layers className="h-3 w-3" />
                  <span>Explore</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
