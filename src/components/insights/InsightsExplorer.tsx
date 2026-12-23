"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { ARTICLES } from "@/data/insights";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "AI",
  "Systems",
  "Entrepreneurship",
  "Technology",
  "Business",
  "Finance",
  "Creativity",
] as const;

export function InsightsExplorer() {
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const catMatch = selectedCat === "All" || article.category === selectedCat;
      const qMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [selectedCat, query]);

  return (
    <div className="space-y-8">
      <div className="glass-panel flex flex-col gap-4 rounded-2xl p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition",
                selectedCat === cat
                  ? "border-[#00D9FF]/50 bg-[#00D9FF]/15 text-[#F5F7FA]"
                  : "border-white/10 bg-[#0D0F12] text-[#929DAA] hover:text-[#F5F7FA]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#929DAA]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search insights..."
            className="w-full rounded-xl border border-white/10 bg-[#0D0F12] py-2 pl-9 pr-3 text-xs text-[#F5F7FA] placeholder-[#929DAA] outline-none focus:border-[#00D9FF]/50"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[#929DAA]">
          No articles match that filter yet.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={article.accent}>{article.category}</Badge>
                  <span className="font-mono text-[11px] text-[#929DAA]">
                    {article.readingTime}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-semibold text-[#F5F7FA] transition group-hover:text-[#00D9FF]">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#929DAA]">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-[#929DAA]">
                <span className="font-mono">{article.publishedAt}</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#F5F7FA] group-hover:text-[#00D9FF]">
                  Read
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
