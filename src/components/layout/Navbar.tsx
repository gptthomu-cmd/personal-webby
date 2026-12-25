"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ALL_NAV_ITEMS, EXPLORE_NAV_ITEMS, PRIMARY_NAV_ITEMS } from "@/data/site";
import { SearchModal } from "./SearchModal";

export function Navbar() {
  const pathname = usePathname();
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setExploreOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setExploreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isExploreActive = EXPLORE_NAV_ITEMS.some((item) => pathname.startsWith(item.href));

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-colors duration-200 backdrop-blur-xl",
          scrolled
            ? "border-white/[0.1] bg-[#0D0F12]/90 shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
            : "border-white/[0.06] bg-[#0D0F12]/75"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="THOMU Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00D9FF]/30 bg-[#121820] font-mono text-sm font-bold tracking-wider text-[#00D9FF] transition group-hover:border-[#00D9FF] group-hover:shadow-[0_0_16px_rgba(0,217,255,0.28)]">
              TH
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-[0.22em] text-[#F5F7FA]">
                THOMU
              </span>
              <span className="hidden font-mono text-[10px] tracking-widest text-[#929DAA] sm:block">
                GEORGE S. THOMAS
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-lg px-3.5 py-2 text-sm font-medium transition",
                    active
                      ? "text-[#F5F7FA]"
                      : "text-[#929DAA] hover:bg-white/[0.04] hover:text-[#F5F7FA]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-[#00D9FF]" />
                  )}
                </Link>
              );
            })}

            {/* Explore Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setExploreOpen((prev) => !prev)}
                aria-expanded={exploreOpen}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition",
                  isExploreActive || exploreOpen
                    ? "bg-white/[0.05] text-[#F5F7FA]"
                    : "text-[#929DAA] hover:bg-white/[0.04] hover:text-[#F5F7FA]"
                )}
              >
                Explore
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    exploreOpen && "rotate-180 text-[#00D9FF]"
                  )}
                />
              </button>

              {exploreOpen && (
                <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-white/10 bg-[#121820]/95 p-2 shadow-2xl backdrop-blur-xl">
                  {EXPLORE_NAV_ITEMS.map((item) => {
                    const active = pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setExploreOpen(false)}
                        className={cn(
                          "block rounded-xl px-3.5 py-2.5 transition",
                          active
                            ? "bg-[#00D9FF]/10 text-[#00D9FF]"
                            : "hover:bg-white/[0.05]"
                        )}
                      >
                        <div className="text-sm font-medium text-[#F5F7FA]">
                          {item.label}
                        </div>
                        <div className="text-xs text-[#929DAA]">
                          {item.description}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#121820] px-3 py-1.5 text-xs text-[#929DAA] transition hover:border-[#00D9FF]/30 hover:text-[#F5F7FA]"
              aria-label="Search website"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-white/10 bg-[#0D0F12] px-1.5 py-0.5 font-mono text-[10px] text-[#929DAA] md:inline">
                Ctrl K
              </kbd>
            </button>

            <Link
              href="/contact"
              className={cn(
                "hidden items-center gap-1.5 rounded-lg border px-4 py-1.5 text-sm font-medium transition sm:inline-flex",
                pathname === "/contact"
                  ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                  : "border-[#00D9FF]/35 bg-[#00D9FF]/10 text-[#F5F7FA] hover:border-[#00D9FF] hover:bg-[#00D9FF]/20"
              )}
            >
              Contact
              <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-lg border border-white/[0.08] bg-[#121820] p-2 text-[#F5F7FA] transition hover:border-white/20 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/[0.06] bg-[#0D0F12]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
            <nav className="grid grid-cols-1 gap-1 sm:grid-cols-2" aria-label="Mobile Navigation">
              {ALL_NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                      active
                        ? "border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#00D9FF]"
                        : "text-[#929DAA] hover:bg-white/[0.04] hover:text-[#F5F7FA]"
                    )}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
