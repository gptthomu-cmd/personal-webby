import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import nodemailer from "nodemailer";
import { createClient } from "@supabase/supabase-js";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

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
    const ip = getClientIp(request.headers);

    if (checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000)) {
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
    const referenceId = `THOMU-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    let savedToDatabase = false;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && supabaseServiceKey) {
      try {
        const supabase = createClient(supabaseUrl, supabaseServiceKey, {
          auth: { persistSession: false },
        });
        const { error: dbErr } = await supabase.from("contact_enquiries").insert({
          name,
          email,
          phone: phone || null,
          category,
          message,
          reference_id: referenceId,
          status: "NEW",
        });
        if (!dbErr) savedToDatabase = true;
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
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #050507; color: #F5F5F7; padding: 28px; border-radius: 14px; border: 1px solid #1E293B;">
        <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #38BDF8;">New Enquiry · ${referenceId}</p>
        <h2 style="margin: 0 0 16px; font-size: 20px; color: #F5F5F7;">georgesthomas.in</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 18px;">
          <tr><td style="padding: 6px 0; color: #94A3B8; width: 120px;">Name</td><td style="padding: 6px 0; color: #F5F5F7;">${safeName}</td></tr>
          <tr><td style="padding: 6px 0; color: #94A3B8;">Email</td><td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #38BDF8;">${safeEmail}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #94A3B8;">Phone</td><td style="padding: 6px 0; color: #F5F5F7;">${safePhone}</td></tr>
          <tr><td style="padding: 6px 0; color: #94A3B8;">Category</td><td style="padding: 6px 0; color: #F5F5F7;">${safeCategory}</td></tr>
        </table>
        <div style="border-top: 1px solid #1E293B; padding-top: 16px; line-height: 1.65; font-size: 14px; color: #E2E8F0;">${safeMessage}</div>
        <div style="margin-top: 20px;">
          <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: ${category} — George S. Thomas`)}" style="display: inline-block; padding: 10px 16px; background: #0EA5E9; color: #050507; font-weight: 600; font-size: 13px; border-radius: 8px; text-decoration: none;">Reply to ${safeName}</a>
        </div>
      </div>
    `;

    const toEmail =
      process.env.CONTACT_TO_EMAIL || "thomuthomus@gmail.com";
    const subjectLine = `[georgesthomas.in] ${category} — ${name} (${referenceId})`;
    const autoReplyEnabled = process.env.CONTACT_AUTO_REPLY === "true";
    let deliveredVia: "resend" | "smtp" | "none" = "none";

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
      deliveredVia = "resend";

      if (autoReplyEnabled) {
        await resend.emails.send({
          from: "George S. Thomas <onboarding@resend.dev>",
          to: [email],
          subject: `Enquiry Received (${referenceId}) — George S. Thomas`,
          html: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #050507; color: #F5F5F7; padding: 24px; border-radius: 12px;"><p>Hi ${safeName},</p><p>Thank you for reaching out regarding <strong>${safeCategory}</strong>. Your message has been logged under reference <strong>${referenceId}</strong> and I will respond shortly.</p><p style="color: #94A3B8;">— George S. Thomas (THOMU)</p></div>`,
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
      deliveredVia = "smtp";

      if (autoReplyEnabled) {
        await transporter.sendMail({
          from: `"George S. Thomas" <${process.env.SMTP_USER}>`,
          to: email,
          subject: `Enquiry Received (${referenceId}) — George S. Thomas`,
          html: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #050507; color: #F5F5F7; padding: 24px; border-radius: 12px;"><p>Hi ${safeName},</p><p>Thank you for reaching out regarding <strong>${safeCategory}</strong>. Your message has been logged under reference <strong>${referenceId}</strong> and I will respond shortly.</p><p style="color: #94A3B8;">— George S. Thomas (THOMU)</p></div>`,
        });
      }
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      deliveredVia,
      savedToDatabase,
      message: "Enquiry received. Thank you for reaching out.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 400 }
    );
  }
}
