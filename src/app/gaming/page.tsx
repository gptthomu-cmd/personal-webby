import type { Metadata } from "next";
import { Cpu, Gamepad2, Monitor, Sparkles, Trophy } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { AbstractVisual } from "@/components/ui/AbstractVisual";

export const metadata: Metadata = {
  title: "Gaming & Digital Entertainment",
  description:
    "THOMU's gaming identity, platform interests, hardware focus, and future setup roadmap.",
  alternates: { canonical: "/gaming" },
};

const GAMING_INTERESTS = [
  "Story-driven & atmospheric single-player worlds",
  "Competitive strategy & tactical decision-making",
  "Open-world exploration & simulation systems",
  "PC hardware optimization & display calibration",
];

const PLATFORMS = [
  { name: "PC Gaming", role: "Primary Platform", detail: "High-refresh desktop environment for gaming, editing, and AI experiments." },
  { name: "Console / Controller", role: "Configurable Placeholder", detail: "Slot reserved for future console & cross-platform profile links." },
  { name: "Cloud & Handheld", role: "Exploring", detail: "Tracking portable gaming hardware and low-latency streaming." },
];

const WISHLIST = [
  "Acoustic-treated dual-purpose creator & gaming desk environment",
  "Custom 3D-printed controller, headset, and cable management mounts",
  "Dedicated high-VRAM workstation upgrade for both 4K gaming and Local AI",
];

export default function GamingPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Digital Entertainment"
                title="Gaming & Interactive Worlds"
                description="Gaming is more than entertainment—it sharpens strategic thinking, inspires futuristic UI aesthetics, and connects deeply with my interest in PC hardware."
                accent="cyan"
              />
              <div className="mt-6 flex flex-wrap gap-2">
                <Badge variant="cyan">Handle: thomudidnot</Badge>
                <Badge variant="neutral">PC &amp; Strategy</Badge>
                <Badge variant="teal">Hardware Enthusiast</Badge>
              </div>
            </div>
            <div className="lg:col-span-5">
              <AbstractVisual
                pattern="nodes"
                accent="cyan"
                label="Gaming Identity // THOMU"
                className="h-56 w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Platforms */}
          <div>
            <h2 className="text-xl font-semibold text-[#F5F7FA]">
              Platforms &amp; Environment
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {PLATFORMS.map((plat) => (
                <div key={plat.name} className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <Monitor className="h-5 w-5 text-[#00D9FF]" />
                    <Badge variant="neutral">{plat.role}</Badge>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#F5F7FA]">
                    {plat.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#929DAA]">{plat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interests & Future Setup */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[#00BFA6]">
                <Gamepad2 className="h-4 w-4" />
                <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                  Gaming Interests
                </h2>
              </div>
              <ul className="mt-4 space-y-3">
                {GAMING_INTERESTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#929DAA]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00BFA6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[#D6B46A]">
                <Cpu className="h-4 w-4" />
                <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                  Future Setup Wishlist
                </h2>
              </div>
              <ul className="mt-4 space-y-3">
                {WISHLIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#929DAA]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B46A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Placeholder slots for future live integrations */}
          <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[#00D9FF]">
                <Trophy className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-[0.2em]">
                  Game Library &amp; Achievements
                </span>
              </div>
              <p className="text-sm text-[#929DAA]">
                Profile integrations (Steam, Discord, and curated game collections) will be connected here in a future update—no fabricated stats displayed.
              </p>
            </div>
            <Badge variant="neutral">
              <Sparkles className="mr-1.5 h-3 w-3 text-[#00D9FF]" />
              Integration Ready
            </Badge>
          </div>
        </div>
      </section>
    </div>
  );
}
