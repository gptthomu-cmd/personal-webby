import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mic, Newspaper } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Media & Public Presence",
  description:
    "Verified interviews, publications, collaborations, and public appearances featuring George S. Thomas (THOMU).",
  alternates: { canonical: "/media" },
};

const CATEGORIES = [
  "Interviews",
  "Articles",
  "Publications",
  "Public Appearances",
  "Media Mentions",
  "Collaborations",
  "Guest Contributions",
];

export default function MediaPage() {
  return (
    <div className="min-h-screen py-16 sm:py-24">
      <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6">
        <SectionHeader
          eyebrow="Press & Appearances"
          title="Media & Public Presence"
          description="A verified archive for future interviews, publications, collaborations, and public appearances. Only genuine, verified appearances are listed here."
          accent="cyan"
        />

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Badge key={c} variant="neutral">
              {c}
            </Badge>
          ))}
        </div>

        {/* Tasteful Honest Empty State */}
        <div className="liquid-glass rounded-2xl p-8 text-center sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10">
            <Mic className="h-5 w-5 text-[#38BDF8]" />
          </div>
          <h2 className="mt-5 text-xl font-semibold text-[#F5F5F7]">
            Quiet Execution Phase
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#8E8E93]">
            No external press features or interviews are listed yet. In keeping with THOMU&apos;s principle of working in silence and never inventing press coverage, verified appearances and collaborations will be published here as they occur.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/40"
            >
              <Newspaper className="h-3.5 w-3.5 text-[#38BDF8]" />
              Read THOMU Journal
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]"
            >
              Media &amp; Collaboration Enquiries
              <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
