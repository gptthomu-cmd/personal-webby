"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_LINKS } from "@/data/site-content";

export function SiteFooter() {
  const { locale, t } = useLanguage();

  const marqueeText =
    "GEORGE S. THOMAS · THOMUDIDNOT · THODUPUZHA · NEDUMPURATH GROUP · ";

  return (
    <footer className="border-t border-[rgba(244,241,234,0.10)] bg-[#0B0B0A] text-[#8E8B82]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Navigation */}
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A359]">
              {locale === "ml" ? "01 / നാവിഗേഷൻ" : "01 / Navigation"}
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="transition hover:text-[#F4F1EA]">
                  {t.nav.links.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#F4F1EA]">
                  {t.nav.links.about}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition hover:text-[#F4F1EA]">
                  {t.nav.links.projects}
                </Link>
              </li>
              <li>
                <Link href="/ventures" className="transition hover:text-[#F4F1EA]">
                  {t.nav.links.ventures}
                </Link>
              </li>
              <li>
                <Link href="/links" className="transition hover:text-[#F4F1EA]">
                  {locale === "ml" ? "ലിങ്കുകൾ" : "Links & QR"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Ventures */}
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A359]">
              {locale === "ml" ? "02 / സംരംഭങ്ങൾ" : "02 / Ventures"}
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={SITE_LINKS.chargeHub.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#F4F1EA]"
                >
                  NKT Charge Hub (Maps)
                </a>
              </li>
              <li>
                <a
                  href={SITE_LINKS.chargeHub.plugShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#F4F1EA]"
                >
                  NKT Charge Hub (PlugShare)
                </a>
              </li>
              <li>
                <Link href="/ventures" className="transition hover:text-[#F4F1EA]">
                  Nedumpurath Towers
                </Link>
              </li>
              <li>
                <Link href="/ventures" className="transition hover:text-[#F4F1EA]">
                  NKT Vessels House
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A359]">
              {locale === "ml" ? "03 / ബന്ധപ്പെടാൻ" : "03 / Direct Contact"}
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_LINKS.email}`}
                  className="break-all transition hover:text-[#F4F1EA]"
                >
                  {SITE_LINKS.email}
                </a>
              </li>
              <li>
                <a
                  href="/api/vcard"
                  download="George-S-Thomas-THOMU.vcf"
                  className="transition hover:text-[#F4F1EA]"
                >
                  Save Contact (.vcf)
                </a>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#F4F1EA]">
                  {t.nav.links.contact}
                </Link>
              </li>
              <li className="font-mono text-xs text-[#8E8B82]">
                {SITE_LINKS.location}
              </li>
            </ul>
          </div>

          {/* Column 4: Technical & Trust */}
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A359]">
              {locale === "ml" ? "04 / ട്രസ്റ്റ് & ടെക്" : "04 / Trust & Specs"}
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="transition hover:text-[#F4F1EA]">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs transition hover:text-[#F4F1EA]"
                >
                  /llms.txt
                </a>
              </li>
              <li>
                <Link
                  href="/not-found-preview"
                  prefetch={false}
                  className="font-mono text-xs transition hover:text-[#F4F1EA]"
                >
                  Custom 404
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs transition hover:text-[#F4F1EA]"
                >
                  /sitemap.xml
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[rgba(244,241,234,0.10)] pt-6 font-mono text-[11px] uppercase tracking-[0.12em] sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright}</p>
          <p>georgesthomas.in · thomudidnot</p>
        </div>
      </div>

      {/* Full-Width LED Marquee Nameplate */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-[rgba(244,241,234,0.10)] bg-[#141412] py-3.5"
      >
        <div className="animate-led-marquee font-mono text-xs uppercase tracking-[0.26em] text-[#D4A359]">
          <span className="pr-4">{marqueeText}</span>
          <span className="pr-4">{marqueeText}</span>
          <span className="pr-4">{marqueeText}</span>
          <span className="pr-4">{marqueeText}</span>
        </div>
      </div>
    </footer>
  );
}
