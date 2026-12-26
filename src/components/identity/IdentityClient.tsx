"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Download, Mail, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { Badge } from "@/components/ui/Badge";

export function IdentityClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleDownloadBio = () => {
    const bioText = [
      `THOMU — ${SITE_CONFIG.fullName}`,
      `Handle: @${SITE_CONFIG.handle}`,
      `Location: ${SITE_CONFIG.location}`,
      `Philosophy: ${SITE_CONFIG.philosophy}`,
      "",
      "Positioning:",
      SITE_CONFIG.roles.join(" | "),
      "",
      "Summary:",
      SITE_CONFIG.heroDescription,
      "",
      "Verified Public Profiles:",
      ...SOCIAL_LINKS.filter((s) => s.url).map((s) => `- ${s.name}: ${s.url}`),
    ].join("\n");

    const blob = new Blob([bioText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "THOMU-George-S-Thomas-Public-Bio.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-12">
      {/* Verified Social Identity Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SOCIAL_LINKS.map((social) => (
          <div
            key={social.id}
            className="liquid-glass flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-[#F5F5F7]">
                  {social.name}
                </h2>
                <Badge variant={social.configured ? "teal" : "neutral"}>
                  {social.configured ? "Verified" : "Configurable"}
                </Badge>
              </div>
              <p className="mt-1 font-mono text-xs text-[#38BDF8]">
                {social.handle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#8E8E93]">
                {social.description}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">
              {social.url ? (
                <>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]"
                  >
                    Open Profile
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(social.id, social.url!)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#8E8E93] transition hover:text-[#F5F5F7]"
                  >
                    {copiedId === social.id ? (
                      <>
                        <Check className="h-3 w-3 text-[#14B8A6]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy URL
                      </>
                    )}
                  </button>
                </>
              ) : (
                <span className="font-mono text-[11px] text-[#52525B]">
                  URL will be published once configured
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Brand Assets & Downloadable Bio */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="liquid-glass rounded-2xl p-6 sm:p-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
            Brand Assets &amp; Tokens
          </p>
          <h2 className="mt-2 text-xl font-semibold text-[#F5F5F7]">
            THOMU Visual Identity
          </h2>
          <p className="mt-2 text-sm text-[#8E8E93]">
            Consistent obsidian dark palette, geometric monogram, and editorial-technical typography.
          </p>
          <div className="mt-5 grid grid-cols-4 gap-3">
            {[
              { name: "Obsidian", hex: "#050507" },
              { name: "Charcoal", hex: "#0D0F12" },
              { name: "Cyan", hex: "#38BDF8" },
              { name: "Gold", hex: "#D6B36A" },
            ].map((swatch) => (
              <button
                key={swatch.name}
                type="button"
                onClick={() => handleCopy(swatch.name, swatch.hex)}
                className="rounded-xl border border-white/[0.08] bg-[#050507]/60 p-2.5 text-left transition hover:border-white/25"
              >
                <div
                  className="h-7 w-full rounded-md border border-white/10"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="mt-2 text-[11px] font-medium text-[#F5F5F7]">
                  {swatch.name}
                </p>
                <p className="font-mono text-[10px] text-[#8E8E93]">
                  {copiedId === swatch.name ? "Copied" : swatch.hex}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="liquid-glass flex flex-col justify-between rounded-2xl p-6 sm:p-7">
          <div>
            <div className="flex items-center gap-2 text-[#14B8A6]">
              <ShieldCheck className="h-4 w-4" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                Public Biography &amp; Contact
              </span>
            </div>
            <h2 className="mt-2 text-xl font-semibold text-[#F5F5F7]">
              Official Bio &amp; Media Kit
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
              Download an accurate plain-text summary of George S. Thomas (THOMU) for introductions, collaborations, or event profiles.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleDownloadBio}
              className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]"
            >
              <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
              Download Public Bio (.txt)
            </button>
            <a
              href="/api/vcard"
              download="george-s-thomas-thomu.vcf"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/40"
            >
              <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
              Save Contact (.vcf)
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-white/25"
            >
              <Mail className="h-3.5 w-3.5 text-[#14B8A6]" />
              Direct Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
