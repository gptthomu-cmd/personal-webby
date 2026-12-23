import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InsightsExplorer } from "@/components/insights/InsightsExplorer";

export const metadata: Metadata = {
  title: "Insights & Publishing",
  description:
    "Essays, notes, and system breakdowns from THOMU on AI orchestration, entrepreneurship, systems architecture, and building.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Editorial & Notes"
            title="Insights"
            description="Perspectives on AI orchestration, building systems, real-world ventures, and long-term thinking."
            accent="cyan"
          />
          <Link
            href="/rss.xml"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-[#121820] px-4 py-2 text-xs font-medium text-[#929DAA] transition hover:border-[#D6B46A]/40 hover:text-[#D6B46A]"
          >
            <Rss className="h-3.5 w-3.5 text-[#D6B46A]" />
            RSS Feed
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsExplorer />
        </div>
      </section>
    </div>
  );
}
