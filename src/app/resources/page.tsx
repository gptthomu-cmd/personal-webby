import type { Metadata } from "next";
import { ArrowUpRight, Bookmark } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { PUBLIC_RESOURCES } from "@/data/learning";

export const metadata: Metadata = {
  title: "Resources & Knowledge",
  description:
    "Curated public library of AI tools, open-source projects, web & systems references, and learning resources used by THOMU.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Public Library"
            title="Resources & Knowledge"
            description="A curated collection of publicly accessible tools, documentation, open-source platforms, and learning references."
            accent="cyan"
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PUBLIC_RESOURCES.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="cyan">{res.category}</Badge>
                    <ArrowUpRight className="h-4 w-4 text-[#929DAA] group-hover:text-[#00D9FF]" />
                  </div>
                  <h2 className="mt-4 flex items-center gap-2 text-lg font-semibold text-[#F5F7FA]">
                    <Bookmark className="h-4 w-4 text-[#00BFA6]" />
                    {res.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                    {res.description}
                  </p>
                </div>
                {res.notes && (
                  <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-[#929DAA]/90">
                    Note: {res.notes}
                  </p>
                )}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
