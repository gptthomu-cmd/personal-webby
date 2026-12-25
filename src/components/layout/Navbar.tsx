"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { t, toggleLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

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
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navLinks = [
    { label: t.nav.links.ventures, href: "/#ventures" },
    { label: t.nav.links.systems, href: "/#systems" },
    { label: t.nav.links.lab, href: "/#lab" },
    { label: t.nav.links.now, href: "/#now" },
    { label: t.nav.links.contact, href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.06] bg-[#050507]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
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
              stroke="rgba(255,255,255,0.16)"
            />
            <path
              d="M10.5 8.5H7.5V15.5H10.5V12.5H9M13 8.5H17M15 8.5V15.5"
              stroke="#F5F5F7"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="truncate">{t.nav.brand}</span>
        </Link>

        {/* Center Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#8E8E93] transition hover:text-[#F5F5F7]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-[#8E8E93] lg:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            {t.nav.locationPill}
          </span>

          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#F5F5F7] transition hover:border-white/[0.22]"
            aria-label="Toggle language between English and Malayalam"
          >
            {t.nav.langToggle}
          </button>

          <Link
            href="/#contact"
            className="hidden rounded-full border border-white/[0.12] bg-white/[0.05] px-3.5 py-1 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/50 hover:bg-white/[0.09] sm:inline-flex"
          >
            {t.nav.cta}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#F5F5F7] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "border-t border-white/[0.06] bg-[#050507]/95 px-4 py-3 backdrop-blur-xl md:hidden",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-[#8E8E93] transition hover:bg-white/[0.04] hover:text-[#F5F7FA]"
            >
              {item.label}
            </Link>
          ))}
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
  );
}
