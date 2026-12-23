import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { IdeasExplorer } from "@/components/ideas/IdeasExplorer";

export const metadata: Metadata = {
  title: "Ideas & Innovation",
  description:
    "THOMU's Ideas Laboratory — archiving future concepts, AI ideas, product prototypes, automation experiments, and business opportunities.",
  alternates: { canonical: "/ideas" },
};

export default function IdeasPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Concept Laboratory"
            title="Ideas & Innovation"
            description="A living archive of future concepts, AI workflows, venture hypotheses, and research notes before they graduate into full projects."
            accent="gold"
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <IdeasExplorer />
        </div>
      </section>
    </div>
  );
}
