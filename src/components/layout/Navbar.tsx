"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { locale, t, toggleLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: locale === "ml" ? "സംരംഭങ്ങൾ" : "Ventures", href: "/#ventures", match: "/ventures" },
    { label: locale === "ml" ? "സിസ്റ്റംസ്" : "Systems", href: "/#systems", match: "/projects" },
    { label: locale === "ml" ? "ലാബ്" : "Lab", href: "/#lab", match: "/lab" },
    { label: t.nav.links.contact, href: "/#contact", match: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[rgba(244,241,234,0.10)] bg-[#0B0B0A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#F4F1EA] transition hover:text-[#D4A359]"
        >
          GEORGE S. THOMAS
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary Navigation"
        >
          {navItems.map((item) => {
            const active = pathname === item.match;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.14em] transition",
                  active
                    ? "text-[#D4A359]"
                    : "text-[#8E8B82] hover:text-[#F4F1EA]"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={toggleLocale}
            className="min-h-10 border border-[rgba(244,241,234,0.16)] px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#F4F1EA] transition hover:border-[#D4A359] hover:text-[#D4A359]"
            aria-label="Toggle language between English and Malayalam"
          >
            {locale === "en" ? "EN / മലയാളം" : "മലയാളം / EN"}
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex min-h-12 items-center border border-[rgba(244,241,234,0.16)] px-3 font-mono text-[11px] text-[#F4F1EA]"
            aria-label="Toggle language between English and Malayalam"
          >
            {t.nav.langToggle}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-12 w-12 items-center justify-center border border-[rgba(244,241,234,0.16)] text-[#F4F1EA]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[rgba(244,241,234,0.10)] bg-[#0B0B0A] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[rgba(244,241,234,0.08)]">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 items-center justify-between py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F1EA] hover:text-[#D4A359]"
              >
                <span>{item.label}</span>
                <span className="text-[#8E8B82]">→</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
