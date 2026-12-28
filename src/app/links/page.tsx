import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, Mail, MapPin, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { QrCodeSvg } from "@/components/ui/QrCodeSvg";
import { ShareButton } from "@/components/ui/ShareButton";
import { SITE_LINKS } from "@/data/site-content";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Links & Digital Card",
  description:
    "Official link-in-bio, verified social profiles, Nedumpurath Group links, and scannable QR code for George S. Thomas (THOMU).",
  alternates: { canonical: "/links" },
};

export default function LinksPage() {
  const baseUrl = getSiteUrl(SITE_LINKS.canonicalDomain);
  const linksUrl = `${baseUrl}/links`;

  const primaryLinks = [
    {
      label: "Official Website",
      sub: "georgesthomas.in",
      href: "/",
      internal: true,
    },
    {
      label: "Nedumpurath Group (NKT Group)",
      sub: "NKT Charge Hub · Nedumpurath Towers · NKT Vessels House",
      href: "/ventures",
      internal: true,
    },
    {
      label: "Systems & AI Portfolio",
      sub: "THOMU Life OS · nkt-fin-os · Homelab",
      href: "/projects",
      internal: true,
    },
    {
      label: "LinkedIn",
      sub: "George S. Thomas",
      href: SITE_LINKS.socials.linkedin,
      internal: false,
    },
    {
      label: "GitHub",
      sub: "@gptthomu-cmd",
      href: "https://github.com/gptthomu-cmd",
      internal: false,
    },
    {
      label: "X (Twitter)",
      sub: "@thomudidnot",
      href: "https://x.com/thomudidnot",
      internal: false,
    },
    {
      label: "Instagram",
      sub: "@george.s.thomas",
      href: SITE_LINKS.socials.instagram,
      internal: false,
    },
    {
      label: "YouTube",
      sub: "@thomudidnot",
      href: SITE_LINKS.socials.youtube,
      internal: false,
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Link-in-Bio · Verified Hub"
        title="George S. Thomas (THOMU)"
        description="Managing Director at Nedumpurath Group · Systems Builder · Creator. All official public links in one place."
      >
        <div className="flex flex-wrap items-center gap-3">
          <ShareButton title="George S. Thomas (THOMU) — Official Links" />
          <a
            href="/api/vcard"
            download="George-S-Thomas-THOMU.vcf"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]"
          >
            <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
            Save Contact (.vcf)
          </a>
        </div>
      </PageHeader>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-8 px-4 sm:px-6 md:grid-cols-[1fr_240px]">
          <div className="space-y-3">
            {primaryLinks.map((item) =>
              item.internal ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="liquid-glass flex items-center justify-between rounded-2xl px-5 py-4 transition hover:border-[#38BDF8]/45"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-sm font-medium text-[#F5F5F7]">
                      {item.label}
                    </p>
                    <p className="truncate text-xs text-[#8E8E93]">{item.sub}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass flex items-center justify-between rounded-2xl px-5 py-4 transition hover:border-[#38BDF8]/45"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-sm font-medium text-[#F5F5F7]">
                      {item.label}
                    </p>
                    <p className="truncate text-xs text-[#8E8E93]">{item.sub}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                </a>
              )
            )}
          </div>

          <aside className="space-y-4">
            <div className="liquid-glass flex flex-col items-center rounded-2xl p-6 text-center">
              <QrCodeSvg value={linksUrl} size={168} />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                Scan Digital Card
              </p>
              <p className="mt-1 text-xs text-[#8E8E93]">
                {linksUrl}
              </p>
            </div>

            <div className="liquid-glass space-y-2.5 rounded-2xl p-5 text-xs text-[#8E8E93]">
              <div className="flex items-center gap-2 text-[#14B8A6]">
                <ShieldCheck className="h-4 w-4" />
                <span className="font-mono uppercase tracking-[0.16em]">
                  Verified Contact
                </span>
              </div>
              <a
                href={`mailto:${SITE_LINKS.email}`}
                className="flex items-center gap-2 text-[#F5F5F7] hover:text-[#38BDF8]"
              >
                <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span className="truncate">{SITE_LINKS.email}</span>
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#14B8A6]" />
                <span>{SITE_LINKS.location}</span>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
