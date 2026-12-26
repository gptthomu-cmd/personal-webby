import type { Metadata } from "next";
import { ShieldAlert, TrendingUp, Wallet, Landmark } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Investment & Financial Interests",
  description:
    "THOMU's public perspective on financial discipline, long-term investing, Indian capital markets, and financial technology.",
  alternates: { canonical: "/investing" },
};

const TOPICS = [
  {
    title: "Personal Finance & Discipline",
    badge: "Foundation",
    accent: "teal" as const,
    description: "Budgeting, cash-flow awareness, emergency reserves, and building structured financial habits early.",
  },
  {
    title: "Indian Stock Market & Equities",
    badge: "Public Markets",
    accent: "cyan" as const,
    description: "Studying long-term equity compounding, business fundamentals, and market cycles in India.",
  },
  {
    title: "Mutual Funds & ETFs",
    badge: "Diversification",
    accent: "cyan" as const,
    description: "Researching index investing, systematic allocation, and low-cost portfolio building blocks.",
  },
  {
    title: "Bonds, Gold, REITs & InvITs",
    badge: "Asset Classes",
    accent: "gold" as const,
    description: "Understanding fixed income stability, precious metals, and yield-oriented real estate and infrastructure trusts.",
  },
  {
    title: "Private Markets & Business Finance",
    badge: "Entrepreneurial",
    accent: "gold" as const,
    description: "Evaluating capital allocation inside operating businesses, real assets, and future ventures.",
  },
  {
    title: "Financial Technology & AI CFO",
    badge: "Systems",
    accent: "teal" as const,
    description: "Designing private tools like THOMU AI CFO to organize financial data and model scenarios cleanly.",
  },
];

export default function InvestingPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Capital & Long-Term Thinking"
            title="Investment & Financial Interests"
            description="Exploring financial literacy, disciplined capital allocation, and asset-building across public markets, real assets, and business finance."
            accent="gold"
          />
        </div>
      </section>

      <section className="border-b border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((topic) => (
              <article key={topic.title} className="glass-panel rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <TrendingUp className="h-5 w-5 text-[#D6B46A]" />
                  <Badge variant={topic.accent}>{topic.badge}</Badge>
                </div>
                <h2 className="mt-4 text-lg font-semibold text-[#F5F7FA]">
                  {topic.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                  {topic.description}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#00BFA6]">
                <Wallet className="h-4 w-4" />
                <h3 className="font-mono text-xs uppercase tracking-[0.2em]">
                  Core Principles
                </h3>
              </div>
              <p className="mt-3 text-sm font-medium text-[#F5F7FA]">
                &ldquo;Build wealth through disciplined decisions, productive assets, controlled spending and long-term thinking.&rdquo;
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                Wealth creation is a byproduct of patience, clarity, business and personal financial separation, and avoiding unnecessary mistakes. My focus is on continuous financial education, understanding risk before upside, and building assets that compound steadily.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#D6B46A]">
                <Landmark className="h-4 w-4" />
                <h3 className="font-mono text-xs uppercase tracking-[0.2em]">
                  Privacy &amp; Disclaimer
                </h3>
              </div>
              <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-[#929DAA]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B46A]" />
                <span>
                  This page reflects personal learning and research interests only. It is not financial or investment advice, and no private portfolio figures or account details are published here.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
