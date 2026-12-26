import type { Metadata } from "next";
import { ArrowUpRight, Download, MapPin, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with George S. Thomas (THOMU) for business enquiries, collaborations, AI systems, and project discussions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Direct Channel"
        title="Contact THOMU"
        description="Open to business enquiries, strategic collaborations, AI system discussions, and creative projects."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left Column: Info & Socials */}
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[#00D9FF]">
                <MessageSquare className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-[0.2em]">
                  Let&apos;s Connect
                </span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-[#F5F7FA]">
                {SITE_CONFIG.fullName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                Whether you want to discuss a venture, explore AI orchestration, or collaborate on a creative build, use the form or reach out on my active channels below.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-[#929DAA]">
                <MapPin className="h-3.5 w-3.5 text-[#00BFA6]" />
                <span>{SITE_CONFIG.location}</span>
              </div>
              <div className="mt-5">
                <a
                  href="/api/vcard"
                  download="george-s-thomas-thomu.vcf"
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]"
                >
                  <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Save Contact (.vcf)
                </a>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6B46A]">
                Social &amp; Digital Profiles
              </h3>
              <div className="mt-4 space-y-3">
                {SOCIAL_LINKS.map((social) => (
                  <div
                    key={social.id}
                    className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0D0F12]/70 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#F5F7FA]">
                        {social.name}
                      </p>
                      <p className="font-mono text-xs text-[#929DAA]">
                        {social.handle}
                      </p>
                    </div>
                    {social.url ? (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-3 py-1.5 text-xs font-medium text-[#00D9FF] transition hover:border-[#00D9FF]"
                      >
                        Open
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] uppercase text-[#929DAA]">
                        Soon
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
