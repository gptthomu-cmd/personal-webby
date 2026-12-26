"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_LINKS } from "@/data/site-content";

export function SiteFooter() {
  const pathname = usePathname();
  const { t } = useLanguage();

  // Homepage already renders ContactFooter with the bottom bar
  if (pathname === "/") return null;

  return (
    <footer className="border-t border-white/[0.06] bg-[#050507]/80 py-8 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 font-mono text-[11px] text-[#52525B] sm:flex-row sm:items-center sm:px-6">
        <p>{t.footer.copyright}</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/" className="transition hover:text-[#F5F5F7]">
            {t.nav.links.home}
          </Link>
          <Link href="/about" className="transition hover:text-[#F5F5F7]">
            {t.nav.links.about}
          </Link>
          <Link href="/projects" className="transition hover:text-[#F5F5F7]">
            {t.nav.links.projects}
          </Link>
          <Link href="/contact" className="transition hover:text-[#F5F5F7]">
            {t.nav.links.contact}
          </Link>
          <Link href="/privacy" className="transition hover:text-[#F5F5F7]">
            {t.footer.privacy}
          </Link>
          <a href="/llms.txt" className="transition hover:text-[#F5F5F7]">
            {t.footer.llms}
          </a>
          <span>{SITE_LINKS.secondaryDomain}</span>
        </div>
      </div>
    </footer>
  );
}
