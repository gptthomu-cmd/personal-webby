import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CreatorGallery } from "@/components/creator/CreatorGallery";
import { SOCIAL_LINKS } from "@/data/site";

export const metadata: Metadata = {
  title: "Creator Portfolio",
  description:
    "THOMU Creator Portfolio covering Video Editing, Content Creation, Digital Design, Creative Experiments, Visual Storytelling, and Personal Branding.",
  alternates: { canonical: "/creator" },
};

export default function CreatorPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Visual Storytelling & Craft"
            title="Creator Portfolio"
            description="Video editing, digital design, creative experiments, and visual storytelling under THOMU. Structured with placeholders ready for upcoming YouTube, Instagram, and media releases."
            accent="teal"
          />
        </div>
      </section>

      <section className="border-b border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CreatorGallery />
        </div>
      </section>

      {/* Platform Integration Ready */}
      <section className="bg-[#121820]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#F5F7FA]">
            Connected &amp; Upcoming Channels
          </h2>
          <p className="mt-1 text-sm text-[#929DAA]">
            Follow active channels or stay tuned as new creator platforms go live.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SOCIAL_LINKS.map((platform) => (
              <div key={platform.id} className="glass-panel rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#F5F7FA]">
                    {platform.name}
                  </span>
                  {platform.url ? (
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${platform.name}`}
                      className="text-[#00D9FF] hover:opacity-80"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] uppercase text-[#929DAA]">
                      Soon
                    </span>
                  )}
                </div>
                <p className="mt-1 font-mono text-xs text-[#929DAA]">
                  {platform.handle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
