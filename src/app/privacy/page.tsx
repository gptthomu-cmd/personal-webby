import type { Metadata } from "next";
import Link from "next/link";
import { Shield } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy, data boundaries, and security principles for the THOMU official personal website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#0D0F12]">
      <section className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Trust & Boundaries"
            title="Privacy Policy"
            description="How public and private layers are separated on the THOMU digital headquarters."
            accent="teal"
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[#00BFA6]">
              <Shield className="h-4 w-4" />
              <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                1. Public vs. Private Separation
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#929DAA]">
              This website is strictly the public-facing layer of the {SITE_CONFIG.brandName} ecosystem. Private personal operating systems (such as THOMU Life OS, THOMU AI CFO, private Second Brain notes, and internal NKT Group business records) are never exposed on or connected to public routes.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#F5F7FA]">
              2. Contact Form Data
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
              When you submit an enquiry through the Contact page, your name, email address, subject, and message are validated and sanitized server-side solely for the purpose of responding to your message. No contact submissions are sold, shared with third-party advertisers, or published.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#F5F7FA]">
              3. Cookies &amp; Tracking
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
              THOMU avoids invasive third-party ad trackers. Only essential browser storage (such as session state for the initial loading transition) is used. If privacy-conscious analytics are enabled in the future, they will remain strictly aggregated and anonymous.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#F5F7FA]">
              4. Contact
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
              For any privacy-related questions, please reach out via the{" "}
              <Link href="/contact" className="text-[#00D9FF] hover:underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
