import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { VenturesBento } from "@/components/sections/VenturesBento";
import { SystemsGrid } from "@/components/sections/SystemsGrid";
import { CreativeLab } from "@/components/sections/CreativeLab";
import { NowAndSetup } from "@/components/sections/NowAndSetup";
import { TimelineAndPrinciples } from "@/components/sections/TimelineAndPrinciples";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { FeaturedProjectsSection, AiAndJournalSection } from "@/components/sections/HomeShowcase";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const HQ_DESTINATIONS = [
  { title: "About Me", desc: "Story, working principles & long-term vision", href: "/about" },
  { title: "My World", desc: "Interactive 6-cluster ecosystem & 12 domains", href: "/my-world" },
  { title: "Project Universe", desc: "Full directory of 9+ active & planned systems", href: "/projects" },
  { title: "THOMU LAB", desc: "Local AI, Ubuntu homelab, 3D printing & R&D", href: "/lab" },
  { title: "AI Ecosystem", desc: "THOMU AI Core & specialized agent blueprint", href: "/ai-ecosystem" },
  { title: "Journal", desc: "Notes, essays & architecture observations", href: "/journal" },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <VenturesBento />
      <FeaturedProjectsSection />
      <SystemsGrid />
      <CreativeLab />
      <NowAndSetup />
      <AiAndJournalSection />

      {/* Digital Headquarters Directory */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
                DIGITAL HEADQUARTERS
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-3xl">
                Explore the Complete THOMU Universe
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#38BDF8] hover:underline"
            >
              View Project Directory
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HQ_DESTINATIONS.map((dest) => (
              <Link key={dest.href} href={dest.href} className="block">
                <GlassCard className="flex h-full items-center justify-between gap-4 p-5">
                  <div>
                    <h3 className="text-sm font-semibold text-[#F5F5F7]">
                      {dest.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#8E8E93]">{dest.desc}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TimelineAndPrinciples />
      <ContactFooter />
    </>
  );
}
