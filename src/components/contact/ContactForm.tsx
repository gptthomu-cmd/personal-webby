"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_LINKS } from "@/data/site-content";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";

const INQUIRY_TYPES = [
  "Business Enquiry",
  "Collaboration",
  "Project Discussion",
  "AI & Systems",
  "General",
] as const;

export function ContactForm() {
  const [inquiryType, setInquiryType] = useState<string>("Business Enquiry");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [mailtoFallback, setMailtoFallback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setStatus("error");
      setFeedback("Please tick the consent box to submit your enquiry.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const formattedMessage = subject.trim()
        ? `[${subject.trim()}] ${message.trim()}`
        : message.trim();

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          category: inquiryType,
          message: formattedMessage,
          consent: true,
          honeypot: website,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please check your inputs.");
        return;
      }

      setStatus("success");
      const refSuffix = data.referenceId ? ` (Ref: ${data.referenceId})` : "";
      setFeedback(`${data.message || "Message sent successfully."}${refSuffix}`);
      if (data.deliveredVia === "none") {
        const sub = encodeURIComponent(`[georgesthomas.in] ${inquiryType} — ${name}`);
        const body = encodeURIComponent(formattedMessage);
        setMailtoFallback(`mailto:${SITE_LINKS.email}?subject=${sub}&body=${body}`);
      } else {
        setMailtoFallback("");
      }
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setConsent(false);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="liquid-glass space-y-6 rounded-2xl p-6 sm:p-8" noValidate>
      <AvailabilityBadge />
      <div>
        <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#929DAA]">
          Enquiry Type
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          {INQUIRY_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setInquiryType(type)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition",
                inquiryType === type
                  ? "border-[#38BDF8]/50 bg-[#38BDF8]/15 text-[#F5F5F7]"
                  : "border-white/10 bg-[#050507] text-[#8E8E93] hover:text-[#F5F5F7]"
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Honeypot field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-[#F5F5F7]">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder-[#8E8E93]/70 outline-none transition focus:border-[#38BDF8]/60"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium text-[#F5F5F7]">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder-[#8E8E93]/70 outline-none transition focus:border-[#38BDF8]/60"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-xs font-medium text-[#F5F5F7]">
            Phone <span className="text-[#8E8E93]">(Optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            maxLength={30}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder-[#8E8E93]/70 outline-none transition focus:border-[#38BDF8]/60"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-xs font-medium text-[#F5F5F7]">
            Subject <span className="text-[#8E8E93]">(Optional)</span>
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            maxLength={160}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="What would you like to discuss?"
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder-[#8E8E93]/70 outline-none transition focus:border-[#38BDF8]/60"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-medium text-[#F5F5F7]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          minLength={10}
          maxLength={2500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share context about your enquiry, venture, or project..."
          className="mt-2 w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#8E8E93]/70 outline-none transition focus:border-[#38BDF8]/60"
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#8E8E93]">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#050507] accent-[#38BDF8]"
        />
        <span>
          I consent to my enquiry details being processed to respond to this message under the{" "}
          <Link href="/privacy" className="text-[#38BDF8] underline underline-offset-2 hover:text-[#F5F5F7]">
            Privacy Notice
          </Link>
          .
        </span>
      </label>

      {status === "error" && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
          {feedback}
        </div>
      )}

      {status === "success" && (
        <div className="space-y-2 rounded-xl border border-[#14B8A6]/35 bg-[#14B8A6]/10 px-4 py-3 text-xs text-[#14B8A6]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{feedback}</span>
          </div>
          {mailtoFallback && (
            <a
              href={mailtoFallback}
              className="inline-flex items-center gap-1.5 text-[#38BDF8] underline underline-offset-2 hover:text-[#F5F5F7]"
            >
              <Mail className="h-3.5 w-3.5" />
              Open in your email app as a direct backup
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#38BDF8]/50 bg-[#38BDF8]/15 px-6 py-3 text-sm font-medium text-[#F5F5F7] transition hover:border-[#38BDF8] hover:bg-[#38BDF8]/25 disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-[#38BDF8]" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4 text-[#38BDF8]" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
