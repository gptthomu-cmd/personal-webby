"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Loader2, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_LINKS } from "@/data/site-content";
import { GlassCard } from "@/components/ui/GlassCard";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { ChapterHeader, FadeInSection } from "@/components/ui/MotionPrimitives";

export function ContactFooter() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState(t.contact.form.categories[0]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!consent) {
      setFeedback({ type: "err", text: t.contact.form.consentError });
      return;
    }

    setIsPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          category,
          message,
          consent: true,
          honeypot,
        }),
      });
      const res = await response.json();

      if (!response.ok || !res.ok) {
        setFeedback({ type: "err", text: res.error || "Unable to send." });
        return;
      }

      setFeedback({
        type: "ok",
        text: res.referenceId
          ? `${t.contact.form.successMessage} (${res.referenceId})`
          : t.contact.form.successMessage,
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setConsent(false);
    } catch {
      setFeedback({ type: "err", text: "Network error. Please try again." });
    } finally {
      setIsPending(false);
    }
  };

  const socials = [
    { label: "LinkedIn", href: SITE_LINKS.socials.linkedin },
    { label: "Instagram", href: SITE_LINKS.socials.instagram },
    { label: "YouTube · thomudidnot", href: SITE_LINKS.socials.youtube },
    { label: "Facebook", href: SITE_LINKS.socials.facebook },
  ];

  return (
    <footer id="contact" className="relative border-t border-white/[0.06] pt-20 pb-10 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInSection>
          <ChapterHeader
            chapter={t.contact.chapter}
            title={t.contact.headline}
          />
        </FadeInSection>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left Column: Direct Email + Copy Toast, Location, Socials */}
          <FadeInSection className="min-w-0 space-y-4 lg:col-span-5">
            <AvailabilityBadge />
            <GlassCard interactive={false} className="p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                {t.contact.emailLabel}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${SITE_LINKS.email}`}
                  className="min-w-0 break-all text-sm font-medium text-[#F5F5F7] transition hover:text-[#38BDF8]"
                >
                  {SITE_LINKS.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#F5F5F7] transition hover:border-[#38BDF8]/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#38BDF8]" />
                      {t.contact.copiedToast}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      {t.contact.copyButton}
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                  {t.contact.locationLabel}
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-sm text-[#8E8E93]">
                  <MapPin className="h-4 w-4 text-[#38BDF8]" />
                  <span>{SITE_LINKS.location}</span>
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                  {t.contact.socialsLabel}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-xs text-[#8E8E93] transition hover:border-white/[0.2] hover:text-[#F5F5F7]"
                    >
                      <span className="truncate">{s.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                    </a>
                  ))}
                </div>
              </div>
            </GlassCard>
          </FadeInSection>

          {/* Right Column: DPDP-Compliant Inquiry Form */}
          <FadeInSection delay={0.05} className="min-w-0 lg:col-span-7">
            <GlassCard interactive={false} className="p-6 sm:p-7">
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="gt-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#8E8E93]"
                    >
                      {t.contact.form.nameLabel}
                    </label>
                    <input
                      id="gt-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.form.namePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-white/[0.08] bg-[#050507]/70 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder-[#52525B] outline-none transition focus:border-[#38BDF8]/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gt-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#8E8E93]"
                    >
                      {t.contact.form.emailLabel}
                    </label>
                    <input
                      id="gt-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.form.emailPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-white/[0.08] bg-[#050507]/70 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder-[#52525B] outline-none transition focus:border-[#38BDF8]/60"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="gt-phone"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#8E8E93]"
                    >
                      {t.contact.form.phoneLabel}
                    </label>
                    <input
                      id="gt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.contact.form.phonePlaceholder}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-white/[0.08] bg-[#050507]/70 px-3.5 py-2.5 text-base text-[#F5F5F7] placeholder-[#52525B] outline-none transition focus:border-[#38BDF8]/60 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gt-category"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#8E8E93]"
                    >
                      {t.contact.form.categoryLabel}
                    </label>
                    <select
                      id="gt-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-white/[0.08] bg-[#050507]/90 px-3.5 py-2.5 text-base text-[#F5F5F7] outline-none transition focus:border-[#38BDF8]/60 sm:text-sm"
                    >
                      {t.contact.form.categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gt-message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#8E8E93]"
                  >
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="gt-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.form.messagePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-white/[0.08] bg-[#050507]/70 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder-[#52525B] outline-none transition focus:border-[#38BDF8]/60"
                  />
                </div>

                {/* Unticked, unbundled DPDP Consent Checkbox */}
                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#8E8E93]">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#050507] accent-[#38BDF8]"
                  />
                  <span>
                    {t.contact.form.consentText}{" "}
                    <Link
                      href="/privacy"
                      className="text-[#38BDF8] underline underline-offset-4 hover:opacity-80"
                    >
                      {t.contact.form.privacyLinkText}
                    </Link>
                    .
                  </span>
                </label>

                {feedback && (
                  <p
                    className={
                      feedback.type === "ok"
                        ? "rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-2 text-xs text-[#38BDF8]"
                        : "rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs text-red-300"
                    }
                  >
                    {feedback.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.07] px-6 py-3 text-sm font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/60 hover:bg-white/[0.12] disabled:opacity-50"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#38BDF8]" />
                      {t.contact.form.submitting}
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5 text-[#38BDF8]" />
                      {t.contact.form.submit}
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </FadeInSection>
        </div>

        {/* Minimal Footer Bottom Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-[#52525B] sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="transition hover:text-[#F5F5F7]">
              {t.footer.privacy}
            </Link>
            <a href="/llms.txt" className="transition hover:text-[#F5F5F7]">
              {t.footer.llms}
            </a>
            <span>
              georgesthomas.in · {SITE_LINKS.secondaryDomain}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
