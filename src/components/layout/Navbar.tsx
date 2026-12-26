"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SearchModal } from "@/components/layout/SearchModal";
import { cn } from "@/lib/utils";

const EXPLORE_LINKS = [
  { label: "THOMU UNIVERSE", href: "/universe", desc: "Interactive 3D ecosystem & relationships" },
  { label: "THOMU LAB", href: "/lab", desc: "Local AI, 3D printing & experiments" },
  { label: "AI Ecosystem", href: "/ai-ecosystem", desc: "THOMU AI Core & agent architecture" },
  { label: "Digital Identity", href: "/identity", desc: "Verified profiles, brand & bio" },
  { label: "Digital Legacy", href: "/legacy", desc: "Philosophy, 11 principles & asset map" },
  { label: "Technology & AI", href: "/technology", desc: "Tools, infrastructure & learning stack" },
  { label: "Creator Studio", href: "/creator", desc: "Video editing, design & storytelling" },
  { label: "Journal / Insights", href: "/journal", desc: "Notes, essays & system breakdowns" },
  { label: "Ideas Lab", href: "/ideas", desc: "Future concepts & prototypes" },
  { label: "Media & Presence", href: "/media", desc: "Verified press & public appearances" },
  { label: "Now", href: "/now", desc: "What I am building right now" },
  { label: "Timeline", href: "/timeline", desc: "Journey, milestones & direction" },
  { label: "Gaming & Hardware", href: "/gaming", desc: "Platforms & setup interests" },
  { label: "Investing", href: "/investing", desc: "Financial literacy & markets" },
  { label: "Learning", href: "/learning", desc: "Courses & development roadmap" },
  { label: "Resources", href: "/resources", desc: "Curated public tools & docs" },
];

export function Navbar() {
  const pathname = usePathname();
  const { t, toggleLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((p) => !p);
      }
      if (e.key === "Escape") {
        setMobileOpen(false);
        setExploreOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const primaryLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "My World", href: "/my-world" },
    { label: "Projects", href: "/projects" },
    { label: "Ventures", href: "/ventures" },
  ];

  const isExploreActive = EXPLORE_LINKS.some((l) => pathname.startsWith(l.href));

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/[0.06] bg-[#050507]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Left: Geometric GT Monogram SVG + Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-medium tracking-[-0.02em] text-[#F5F5F7] transition hover:opacity-85"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="1"
                y="1"
                width="22"
                height="22"
                rx="6"
                fill="rgba(255,255,255,0.03)"
                stroke="rgba(56,189,248,0.35)"
              />
              <path
                d="M10.5 8.5H7.5V15.5H10.5V12.5H9M13 8.5H17M15 8.5V15.5"
                stroke="#F5F5F7"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-mono text-xs font-semibold tracking-[0.2em]">
              THOMU
            </span>
          </Link>

          {/* Center Links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {primaryLinks.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-lg px-3 py-1.5 text-xs font-medium transition",
                    active ? "text-[#F5F5F7]" : "text-[#8E8E93] hover:text-[#F5F5F7]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-[#38BDF8]" />
                  )}
                </Link>
              );
            })}

            {/* Explore Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setExploreOpen((p) => !p)}
                aria-expanded={exploreOpen}
                className={cn(
                  "flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition",
                  isExploreActive || exploreOpen
                    ? "bg-white/[0.05] text-[#F5F5F7]"
                    : "text-[#8E8E93] hover:text-[#F5F5F7]"
                )}
              >
                Explore
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    exploreOpen && "rotate-180 text-[#38BDF8]"
                  )}
                />
              </button>

              {exploreOpen && (
                <div className="liquid-glass absolute left-1/2 mt-2 grid w-[520px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl bg-[#0D0F12]/95 p-2.5 shadow-2xl">
                  {EXPLORE_LINKS.map((item) => {
                    const active = pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setExploreOpen(false)}
                        className={cn(
                          "rounded-xl px-3 py-2 transition",
                          active
                            ? "bg-[#38BDF8]/12 text-[#38BDF8]"
                            : "hover:bg-white/[0.05]"
                        )}
                      >
                        <div className="text-xs font-medium text-[#F5F5F7]">
                          {item.label}
                        </div>
                        <div className="truncate text-[11px] text-[#8E8E93]">
                          {item.desc}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className={cn(
                "relative rounded-lg px-3 py-1.5 text-xs font-medium transition",
                pathname === "/contact"
                  ? "text-[#F5F5F7]"
                  : "text-[#8E8E93] hover:text-[#F5F5F7]"
              )}
            >
              Contact
              {pathname === "/contact" && (
                <span className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-[#38BDF8]" />
              )}
            </Link>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#8E8E93] transition hover:border-[#38BDF8]/40 hover:text-[#F5F5F7]"
              aria-label="Open global search"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-white/10 px-1 font-mono text-[9px] xl:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#F5F5F7] transition hover:border-white/[0.22]"
              aria-label="Toggle language between English and Malayalam"
            >
              {t.nav.langToggle}
            </button>

            <Link
              href="/contact"
              className="hidden rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3.5 py-1 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8] sm:inline-flex"
            >
              {t.nav.cta}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#F5F5F7] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={cn(
            "max-h-[75vh] overflow-y-auto border-t border-white/[0.06] bg-[#050507]/95 px-4 py-3 backdrop-blur-xl lg:hidden",
            mobileOpen ? "block" : "hidden"
          )}
        >
          <nav className="grid grid-cols-2 gap-1" aria-label="Mobile Navigation">
            {[...primaryLinks, ...EXPLORE_LINKS, { label: "Contact", href: "/contact" }].map(
              (item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2 text-xs font-medium transition",
                      active
                        ? "bg-[#38BDF8]/12 text-[#38BDF8]"
                        : "text-[#8E8E93] hover:bg-white/[0.04] hover:text-[#F5F5F7]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }
            )}
          </nav>
        </div>

        {/* Subtle scroll-progress hairline */}
        <div className="h-px w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-[#38BDF8]/70 to-[#E2E8F0]/60 transition-[width] duration-75"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
