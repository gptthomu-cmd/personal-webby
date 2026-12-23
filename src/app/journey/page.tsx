import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { JourneyTimeline } from "@/components/journey/JourneyTimeline";

export const metadata: Metadata = {
  title: "Journey & Milestones",
  description:
    "The personal, entrepreneurial, and technological timeline of George S. Thomas (THOMU) — verified milestones and long-term goals.",
  alternates: { canonical: "/journey" },
};

export default function JourneyPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Timeline & Direction"
            title="Journey & Milestones"
            description="Key chapters from early technical curiosity and business grounding to building the THOMU ecosystem and shaping the road ahead."
            accent="cyan"
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <JourneyTimeline />
        </div>
      </section>
    </div>
  );
}
