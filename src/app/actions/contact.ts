"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  category: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(2500),
  consent: z.literal(true, {
    error: "Consent is required under India DPDPA.",
  }),
  honeypot: z.string().max(200).optional(),
  turnstileToken: z.string().optional(),
});

export interface ContactActionResult {
  ok: boolean;
  error?: string;
}

export async function submitContactInquiry(
  input: unknown
): Promise<ContactActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Invalid form data.";
    return { ok: false, error: firstIssue };
  }

  const { name, email, category, message, honeypot, turnstileToken } = parsed.data;

  // Built-in honeypot spam protection
  if (honeypot && honeypot.trim().length > 0) {
    return { ok: true };
  }

  // Optional Cloudflare Turnstile verification
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!turnstileToken) {
      return { ok: false, error: "Please complete the verification check." };
    }
    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: turnstileToken,
        }),
      }
    );
    const verifyData = await verifyRes.json();
    if (!verifyData?.success) {
      return { ok: false, error: "Verification failed. Please try again." };
    }
  }

  // Optional Resend email delivery hook
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail =
    process.env.CONTACT_TO_EMAIL || "georgesthomasnedumpurath@gmail.com";

  if (resendKey) {
    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "THOMU Website <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `[georgesthomas.in] ${category} — ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nCategory: ${category}\n\n${message}`,
      }),
    });

    if (!emailRes.ok) {
      return {
        ok: false,
        error: "Unable to deliver inquiry right now. Please email directly.",
      };
    }
  } else if (process.env.NODE_ENV !== "production") {
    console.info("[Contact Inquiry - Dev Mode]", { name, email, category });
  }

  return { ok: true };
}
