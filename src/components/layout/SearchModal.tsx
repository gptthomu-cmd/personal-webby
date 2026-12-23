"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, FolderKanban, Globe, Lightbulb, Cpu, Compass } from "lucide-react";
import { ALL_NAV_ITEMS } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { WORLD_DOMAINS } from "@/data/world";
import { IDEAS } from "@/data/ideas";
import { TECH_STACK } from "@/data/technology";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  href: string;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const entries: SearchEntry[] = useMemo(() => {
    const pages: SearchEntry[] = ALL_NAV_ITEMS.map((item) => {
      const desc = (item as { description?: string }).description;
      return {
        id: `page-${item.href}`,
        title: item.label,
        subtitle: typeof desc === "string" ? desc : "Navigation page",
        category: "Page",
        href: item.href,
      };
    });

    const projects = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      title: p.name,
      subtitle: `${p.category} · ${p.status} — ${p.tagline}`,
      category: "Project",
      href: `/projects/${p.slug}`,
    }));

    const domains = WORLD_DOMAINS.map((d) => ({
      id: `world-${d.id}`,
      title: d.title,
      subtitle: d.subtitle,
      category: "My World",
      href: `/my-world#${d.id}`,
    }));

    const ideas = IDEAS.map((i) => ({
      id: `idea-${i.id}`,
      title: i.title,
      subtitle: `${i.category} · ${i.status}`,
      category: "Idea",
      href: `/ideas#${i.id}`,
    }));

    const tech = TECH_STACK.map((t) => ({
      id: `tech-${t.name}`,
      title: t.name,
      subtitle: `${t.domain} · ${t.usage === "active" ? "Actively Used" : "Learning & Researching"}`,
      category: "Technology",
      href: "/technology",
    }));

    return [...pages, ...projects, ...domains, ...ideas, ...tech];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 8);
    return entries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query, entries]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const getIcon = (cat: string) => {
    switch (cat) {
      case "Project":
        return <FolderKanban className="h-4 w-4 text-[#00D9FF]" />;
      case "My World":
        return <Globe className="h-4 w-4 text-[#00BFA6]" />;
      case "Idea":
        return <Lightbulb className="h-4 w-4 text-[#D6B46A]" />;
      case "Technology":
        return <Cpu className="h-4 w-4 text-[#00D9FF]" />;
      default:
        return <Compass className="h-4 w-4 text-[#929DAA]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-md sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Search THOMU website"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#121820] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#00D9FF]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, domains, ideas, or tech..."
            className="w-full bg-transparent text-sm text-[#F5F7FA] placeholder-[#929DAA] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#929DAA] transition hover:bg-white/[0.06] hover:text-[#F5F7FA]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#929DAA]">
              No matching entries found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      router.push(item.href);
                      onClose();
                    }}
                    className="group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition hover:bg-white/[0.05]"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-[#171E26]">
                        {getIcon(item.category)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#F5F7FA]">
                          {item.title}
                        </p>
                        <p className="truncate text-xs text-[#929DAA]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="ml-3 flex shrink-0 items-center gap-2">
                      <span className="rounded-md border border-white/[0.06] bg-[#171E26] px-2 py-0.5 font-mono text-[10px] text-[#929DAA]">
                        {item.category}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#929DAA] opacity-0 transition group-hover:translate-x-0.5 group-hover:text-[#00D9FF] group-hover:opacity-100" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#0D0F12]/60 px-4 py-2 text-[11px] text-[#929DAA]">
          <span>THOMU Digital HQ Index</span>
          <span className="font-mono">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
