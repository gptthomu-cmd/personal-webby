import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { EXPLORE_NAV_ITEMS, PRIMARY_NAV_ITEMS, SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0D0F12]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Philosophy */}
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00D9FF]/30 bg-[#121820] font-mono text-sm font-bold text-[#00D9FF]">
                TH
              </span>
              <div>
                <p className="text-sm font-semibold tracking-[0.22em] text-[#F5F7FA]">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="font-mono text-[11px] text-[#929DAA]">
                  {SITE_CONFIG.fullName} · @{SITE_CONFIG.handle}
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#929DAA]">
              {SITE_CONFIG.heroDescription}
            </p>

            <div className="rounded-xl border border-white/[0.06] bg-[#121820]/80 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D6B46A]">
                Personal Philosophy
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F5F7FA]">
                {SITE_CONFIG.philosophy}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#929DAA]">
              <MapPin className="h-3.5 w-3.5 text-[#00BFA6]" />
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F7FA]">
                Core
              </h3>
              <ul className="space-y-2.5 text-sm">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#929DAA] transition hover:text-[#00D9FF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/contact"
                    className="text-[#929DAA] transition hover:text-[#00D9FF]"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-[#929DAA] transition hover:text-[#00D9FF]"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F7FA]">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                {EXPLORE_NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#929DAA] transition hover:text-[#00D9FF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 space-y-3 sm:col-span-1">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F7FA]">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    {social.url ? (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#929DAA] transition hover:text-[#00D9FF]"
                      >
                        {social.name}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[#929DAA]/60">
                        {social.name}
                        <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9px] uppercase">
                          Soon
                        </span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-[#929DAA] sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_CONFIG.brandName} ({SITE_CONFIG.fullName}). All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Engineered as a modular digital headquarters.
          </p>
        </div>
      </div>
    </footer>
  );
}
