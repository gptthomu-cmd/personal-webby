"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ALL_NAV_ITEMS } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { WORLD_DOMAINS } from "@/data/world";
import { IDEAS } from "@/data/ideas";
import { ARTICLES } from "@/data/insights";
import { PUBLIC_RESOURCES } from "@/data/learning";

export function SearchResultsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQ = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQ);

  const index = useMemo(
    () => [
      ...ALL_NAV_ITEMS.map((i) => ({
        id: `nav-${i.href}`,
        title: i.label,
        subtitle: (i as { description?: string }).description || "Page",
        type: "Page",
        href: i.href,
      })),
      ...PROJECTS.map((p) => ({
        id: `proj-${p.slug}`,
        title: p.name,
        subtitle: `${p.category} · ${p.status} — ${p.tagline}`,
        type: "Project",
        href: `/projects/${p.slug}`,
      })),
      ...ARTICLES.map((a) => ({
        id: `art-${a.slug}`,
        title: a.title,
        subtitle: `${a.category} — ${a.excerpt}`,
        type: "Insight",
        href: `/insights/${a.slug}`,
      })),
      ...WORLD_DOMAINS.map((d) => ({
        id: `dom-${d.id}`,
        title: d.title,
        subtitle: d.description,
        type: "My World",
        href: `/my-world#${d.id}`,
      })),
      ...IDEAS.map((idea) => ({
        id: `idea-${idea.id}`,
        title: idea.title,
        subtitle: `${idea.category} · ${idea.status} — ${idea.description}`,
        type: "Idea",
        href: `/ideas#${idea.id}`,
      })),
      ...PUBLIC_RESOURCES.map((r) => ({
        id: `res-${r.id}`,
        title: r.title,
        subtitle: `${r.category} — ${r.description}`,
        type: "Resource",
        href: "/resources",
      })),
    ],
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 12);
    return index.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [query, index]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.replace(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00D9FF]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a keyword to filter..."
          className="w-full rounded-2xl border border-white/10 bg-[#121820] py-3.5 pl-11 pr-4 text-sm text-[#F5F7FA] placeholder-[#929DAA] outline-none focus:border-[#00D9FF]/60"
        />
      </form>

      <div className="space-y-3">
        {results.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[#929DAA]">
            No matching results for &ldquo;{query}&rdquo;.
          </div>
        ) : (
          results.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="glass-panel glass-panel-hover group flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Badge variant="neutral">{item.type}</Badge>
                  <h2 className="truncate text-base font-semibold text-[#F5F7FA] group-hover:text-[#00D9FF]">
                    {item.title}
                  </h2>
                </div>
                <p className="mt-1 truncate text-xs text-[#929DAA]">
                  {item.subtitle}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#929DAA] group-hover:text-[#00D9FF]" />
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
