"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Loader2, Mail, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_LINKS } from "@/data/site-content";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";

export function ContactFooter() {
  const { locale, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState(t.contact.form.categories[0]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "ok" | "err";
    text: string;
    mailto?: string;
  } | null>(null);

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

      const mailto =
        res.deliveredVia === "none"
          ? `mailto:${SITE_LINKS.email}?subject=${encodeURIComponent(
              `[georgesthomas.in] ${category} — ${name}`
            )}&body=${encodeURIComponent(message)}`
          : undefined;

      setFeedback({
        type: "ok",
        text: res.referenceId
          ? `${t.contact.form.successMessage} (${res.referenceId})`
          : t.contact.form.successMessage,
        mailto,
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

  return (
    <section
      id="contact"
      className="bg-[#0B0B0A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8B82]">
            07 / {locale === "ml" ? "ബന്ധപ്പെടുക" : "DIRECT CORRESPONDENCE"}
          </p>
          <h2 className="font-display mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] tracking-[-0.02em] text-[#F4F1EA]">
            {t.contact.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 border-t border-[rgba(244,241,234,0.10)] lg:grid-cols-12">
          {/* Left Column: Direct Details */}
          <div className="space-y-8 border-b border-[rgba(244,241,234,0.10)] py-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:pr-10">
            <AvailabilityBadge />

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8B82]">
                {t.contact.emailLabel}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${SITE_LINKS.email}`}
                  className="break-all text-base text-[#F4F1EA] transition hover:text-[#D4A359]"
                >
                  {SITE_LINKS.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-12 items-center gap-1.5 border border-[rgba(244,241,234,0.16)] px-3 py-1 font-mono text-[11px] uppercase text-[#F4F1EA] transition hover:border-[#D4A359] hover:text-[#D4A359]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#D4A359]" />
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
            </div>

            <div className="border-t border-[rgba(244,241,234,0.10)] pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8B82]">
                {t.contact.locationLabel}
              </p>
              <p className="mt-2 text-sm text-[#F4F1EA]">{SITE_LINKS.location}</p>
            </div>
          </div>

          {/* Right Column: Editorial Form */}
          <div className="bg-[#141412] p-6 sm:p-10 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="hp-company">Website</label>
                <input
                  id="hp-company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cf-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]"
                  >
                    {t.contact.form.nameLabel}
                  </label>
                  <input
                    id="cf-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.form.namePlaceholder}
                    className="mt-2 min-h-12 w-full border border-[rgba(244,241,234,0.14)] bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F4F1EA] placeholder-[#8E8B82]/60 outline-none transition focus:border-[#D4A359]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cf-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]"
                  >
                    {t.contact.form.emailLabel}
                  </label>
                  <input
                    id="cf-email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.form.emailPlaceholder}
                    className="mt-2 min-h-12 w-full border border-[rgba(244,241,234,0.14)] bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F4F1EA] placeholder-[#8E8B82]/60 outline-none transition focus:border-[#D4A359]"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cf-phone"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]"
                  >
                    {t.contact.form.phoneLabel}
                  </label>
                  <input
                    id="cf-phone"
                    type="tel"
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.form.phonePlaceholder}
                    className="mt-2 min-h-12 w-full border border-[rgba(244,241,234,0.14)] bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F4F1EA] placeholder-[#8E8B82]/60 outline-none transition focus:border-[#D4A359]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cf-cat"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]"
                  >
                    {t.contact.form.categoryLabel}
                  </label>
                  <select
                    id="cf-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-2 min-h-12 w-full border border-[rgba(244,241,234,0.14)] bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F4F1EA] outline-none transition focus:border-[#D4A359]"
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
                  htmlFor="cf-msg"
                  className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]"
                >
                  {t.contact.form.messageLabel}
                </label>
                <textarea
                  id="cf-msg"
                  required
                  rows={4}
                  minLength={10}
                  maxLength={2500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.form.messagePlaceholder}
                  className="mt-2 w-full border border-[rgba(244,241,234,0.14)] bg-[#0B0B0A] px-4 py-3 text-sm text-[#F4F1EA] placeholder-[#8E8B82]/60 outline-none transition focus:border-[#D4A359]"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#8E8B82]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 border border-[rgba(244,241,234,0.2)] bg-[#0B0B0A] accent-[#D4A359]"
                />
                <span>
                  {t.contact.form.consentText}{" "}
                  <Link
                    href="/privacy"
                    className="text-[#D4A359] underline underline-offset-2"
                  >
                    {t.footer.privacy}
                  </Link>
                </span>
              </label>

              {feedback && (
                <div
                  className={`border px-4 py-3 text-xs ${
                    feedback.type === "ok"
                      ? "border-[#D4A359]/40 bg-[#0B0B0A] text-[#F4F1EA]"
                      : "border-red-500/40 bg-red-500/10 text-red-300"
                  }`}
                >
                  <p>{feedback.text}</p>
                  {feedback.mailto && (
                    <a
                      href={feedback.mailto}
                      className="mt-2 inline-flex items-center gap-1.5 text-[#D4A359] underline underline-offset-2"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open in email app
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 border border-[#D4A359] bg-[#D4A359] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0B0B0A] transition hover:bg-transparent hover:text-[#D4A359] disabled:opacity-60 sm:w-auto"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t.contact.form.submitting}
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    {t.contact.form.submit}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
