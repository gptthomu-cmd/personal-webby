import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MyWorldExplorer } from "@/components/world/MyWorldExplorer";
import { EcosystemGraph } from "@/components/world/EcosystemGraph";

export const metadata: Metadata = {
  title: "My World",
  description:
    "Interactive overview of THOMU's 12 domains: Entrepreneurship, Technology, AI, Business, Investing, Content Creation, Video Editing, Gaming, 3D Printing, Digital Systems, Automation, and Innovation.",
  alternates: { canonical: "/my-world" },
};

export default function MyWorldPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="12 Domains of Focus"
            title="My World"
            description="Every interest and discipline inside THOMU connects—from business operations and investing to AI orchestration, 3D printing, gaming, and visual storytelling."
            accent="teal"
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <EcosystemGraph />
          <MyWorldExplorer />
        </div>
      </section>
    </div>
  );
}
