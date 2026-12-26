import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import nodemailer from "nodemailer";
import { createClient } from "@supabase/supabase-js";

// IP rate limiter: max 5 requests per 10 minutes per IP
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().max(30).optional().default(""),
  category: z.string().trim().min(2).max(80).default("General"),
  message: z.string().trim().min(10, "Please enter a message (at least 10 characters).").max(2500),
  consent: z.literal(true, {
    error: "Please tick the consent box to submit your inquiry.",
  }),
  honeypot: z.string().max(200).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message || "Invalid enquiry details.";
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const { name, email, phone, category, message, honeypot } = parsed.data;

    // Hidden honeypot: silently return 200 OK without emailing
    if (honeypot && honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    // 1. Optional Supabase Lead Backup (server-side service role only)
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && supabaseServiceKey) {
      try {
        const supabase = createClient(supabaseUrl, supabaseServiceKey, {
          auth: { persistSession: false },
        });
        await supabase.from("contact_enquiries").insert({
          name,
          email,
          phone: phone || null,
          category,
          message,
        });
      } catch {
        // Non-blocking backup log
      }
    }

    // 2. HTML-escape all user fields before rendering email HTML
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeCategory = escapeHtml(category);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const htmlBody = `
      <div style="font-family: sans-serif; background: #050507; color: #F5F5F7; padding: 24px; border-radius: 12px;">
        <h2 style="margin: 0 0 12px; color: #38BDF8;">New Enquiry — georgesthomas.in</h2>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${safeEmail}</p>
        <p style="margin: 4px 0;"><strong>Phone:</strong> ${safePhone}</p>
        <p style="margin: 4px 0;"><strong>Enquiry Type:</strong> ${safeCategory}</p>
        <hr style="border: 0; border-top: 1px solid #26313D; margin: 16px 0;" />
        <p style="line-height: 1.6;">${safeMessage}</p>
      </div>
    `;

    const toEmail =
      process.env.CONTACT_TO_EMAIL || "georgesthomasnedumpurath@gmail.com";
    const subjectLine = `[georgesthomas.in] ${category} — ${name}`;
    const autoReplyEnabled = process.env.CONTACT_AUTO_REPLY === "true";

    // 3. Primary Delivery: Resend SDK
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from: "THOMU Website <onboarding@resend.dev>",
        to: [toEmail],
        replyTo: email,
        subject: subjectLine,
        html: htmlBody,
      });

      if (error) {
        return NextResponse.json(
          { error: "Unable to send email right now. Please email directly." },
          { status: 502 }
        );
      }

      if (autoReplyEnabled) {
        await resend.emails.send({
          from: "George S. Thomas <onboarding@resend.dev>",
          to: [email],
          subject: "Enquiry Received — George S. Thomas",
          html: `<p>Hi ${safeName},</p><p>Thank you for reaching out regarding <strong>${safeCategory}</strong>. Your message has been received and I will respond shortly.</p><p>— George S. Thomas</p>`,
        });
      }
    } else if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      // 4. Fallback Delivery: Nodemailer + Gmail SMTP
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: true,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"THOMU Website" <${process.env.SMTP_USER}>`,
        to: toEmail,
        replyTo: email,
        subject: subjectLine,
        html: htmlBody,
      });

      if (autoReplyEnabled) {
        await transporter.sendMail({
          from: `"George S. Thomas" <${process.env.SMTP_USER}>`,
          to: email,
          subject: "Enquiry Received — George S. Thomas",
          html: `<p>Hi ${safeName},</p><p>Thank you for reaching out regarding <strong>${safeCategory}</strong>. Your message has been received and I will respond shortly.</p><p>— George S. Thomas</p>`,
        });
      }
    }

    return NextResponse.json({
      ok: true,
      message: "Enquiry received. Thank you for reaching out.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 400 }
    );
  }
}
