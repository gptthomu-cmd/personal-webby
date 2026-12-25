import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, ShieldCheck, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { VENTURES, VENTURE_PRINCIPLES } from "@/data/ventures";

export const metadata: Metadata = {
  title: "Business & Ventures",
  description:
    "Public overview of THOMU's entrepreneurial interests, NKT Groups (Thodupuzha, Kerala), NKT Vessels House, Nedumpurath Towers, and NKT Charge Hub.",
  alternates: { canonical: "/ventures" },
};

export default function VenturesPage() {
  return (
    <div className="bg-[#0D0F12]">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Entrepreneurship & Assets · NKT Groups, Thodupuzha"
            title="Business & Ventures"
            description="Bridging grounded commercial operations and physical assets in Thodupuzha, Kerala with modern digital systems and future-ready infrastructure."
            accent="gold"
          />
        </div>
      </section>

      {/* Ventures Grid */}
      <section className="border-b border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {VENTURES.map((venture) => (
              <article
                key={venture.id}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Badge variant={venture.accent}>{venture.sector}</Badge>
                    <span className="font-mono text-xs text-[#929DAA]">
                      {venture.status}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0D0F12]">
                      <Building2 className="h-5 w-5 text-[#D6B46A]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-[#F5F7FA]">
                        {venture.name}
                      </h2>
                      <p className="text-xs text-[#929DAA]">{venture.role}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#929DAA]">
                    {venture.summary}
                  </p>

                  <div className="mt-5 space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F7FA]">
                      Focus Areas
                    </p>
                    <ul className="space-y-1.5">
                      {venture.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2 text-sm text-[#929DAA]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#D6B46A]" />
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#0D0F12]/70 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00D9FF]">
                    Technology Integration
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#929DAA]">
                    {venture.techIntegration}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Entrepreneurship Philosophy */}
      <section className="border-b border-white/[0.06] bg-[#121820]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Business Philosophy"
            title="How I Approach Business & Innovation"
            description="Combining traditional operational discipline with modern systems architecture."
            accent="teal"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {VENTURE_PRINCIPLES.map((item) => (
              <div key={item.title} className="glass-panel rounded-2xl p-6">
                <Zap className="h-5 w-5 text-[#00BFA6]" />
                <h3 className="mt-4 text-lg font-semibold text-[#F5F7FA]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Public Boundary & Contact */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#D6B46A]">
                <ShieldCheck className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-[0.2em]">
                  Public Overview Notice
                </span>
              </div>
              <h3 className="text-xl font-semibold text-[#F5F7FA]">
                Interested in business partnerships or venture discussions?
              </h3>
              <p className="max-w-xl text-sm text-[#929DAA]">
                This page presents a high-level public overview. Internal operations and private business records remain strictly confidential.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#D6B46A]/45 bg-[#D6B46A]/15 px-5 py-3 text-sm font-medium text-[#F5F7FA] transition hover:border-[#D6B46A]"
            >
              Business Enquiries
              <ArrowRight className="h-4 w-4 text-[#D6B46A]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
