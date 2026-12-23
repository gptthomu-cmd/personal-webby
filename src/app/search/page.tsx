import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SearchResultsClient } from "@/components/search/SearchResultsClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Search across THOMU pages, projects, domains, ideas, insights, and resources.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="bg-[#0D0F12] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Global Index"
          title="Search THOMU"
          description="Search across projects, insights, domains, ideas, and public resources."
          accent="cyan"
        />

        <Suspense
          fallback={
            <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[#929DAA]">
              Loading search index...
            </div>
          }
        >
          <SearchResultsClient />
        </Suspense>
      </div>
    </div>
  );
}
