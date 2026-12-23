"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";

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
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          name,
          email,
          subject,
          message,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please check your inputs.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message sent successfully.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel space-y-6 rounded-2xl p-6 sm:p-8" noValidate>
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
                  ? "border-[#00D9FF]/50 bg-[#00D9FF]/15 text-[#F5F7FA]"
                  : "border-white/10 bg-[#0D0F12] text-[#929DAA] hover:text-[#F5F7FA]"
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
          <label htmlFor="name" className="block text-xs font-medium text-[#F5F7FA]">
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
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#0D0F12] px-4 py-2.5 text-sm text-[#F5F7FA] placeholder-[#929DAA]/70 outline-none transition focus:border-[#00D9FF]/60"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium text-[#F5F7FA]">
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
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#0D0F12] px-4 py-2.5 text-sm text-[#F5F7FA] placeholder-[#929DAA]/70 outline-none transition focus:border-[#00D9FF]/60"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-xs font-medium text-[#F5F7FA]">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          minLength={3}
          maxLength={160}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="What would you like to discuss?"
          className="mt-2 w-full rounded-xl border border-white/10 bg-[#0D0F12] px-4 py-2.5 text-sm text-[#F5F7FA] placeholder-[#929DAA]/70 outline-none transition focus:border-[#00D9FF]/60"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-medium text-[#F5F7FA]">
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
          className="mt-2 w-full rounded-xl border border-white/10 bg-[#0D0F12] px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#929DAA]/70 outline-none transition focus:border-[#00D9FF]/60"
        />
      </div>

      {status === "error" && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
          {feedback}
        </div>
      )}

      {status === "success" && (
        <div className="flex items-center gap-2 rounded-xl border border-[#00BFA6]/35 bg-[#00BFA6]/10 px-4 py-3 text-xs text-[#00BFA6]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#00D9FF]/50 bg-[#00D9FF]/15 px-6 py-3 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00D9FF] hover:bg-[#00D9FF]/25 disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-[#00D9FF]" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4 text-[#00D9FF]" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
