import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import nodemailer from "nodemailer";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const toEmail =
    typeof body?.to === "string" && body.to.includes("@")
      ? body.to.trim()
      : process.env.CONTACT_TO_EMAIL || "thomuthomus@gmail.com";

  const resendKey = process.env.RESEND_API_KEY;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #050507; color: #F5F5F7; padding: 28px; border-radius: 14px; border: 1px solid #1E293B;">
      <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #38BDF8;">THOMU Admin Diagnostics</p>
      <h2 style="margin: 0 0 12px; font-size: 20px; color: #F5F5F7;">Live Email Delivery Test</h2>
      <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #94A3B8;">
        This test email confirms your website enquiry pipeline can deliver directly to <strong style="color: #F5F5F7;">${toEmail}</strong>.
      </p>
    </div>
  `;

  try {
    if (resendKey) {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from: "THOMU Website <onboarding@resend.dev>",
        to: [toEmail],
        subject: "[THOMU Admin] Live Email Delivery Test",
        html,
      });
      if (error) {
        return NextResponse.json(
          { ok: false, driver: "resend", error: error.message },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, driver: "resend", to: toEmail });
    }

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: true,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from: `"THOMU Website" <${smtpUser}>`,
        to: toEmail,
        subject: "[THOMU Admin] Live Email Delivery Test",
        html,
      });
      return NextResponse.json({ ok: true, driver: "smtp", to: toEmail });
    }

    return NextResponse.json(
      {
        ok: false,
        driver: "none",
        error:
          "No mail provider configured. Set RESEND_API_KEY or SMTP_USER + SMTP_PASS in Vercel Environment Variables.",
      },
      { status: 503 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to send test email.",
      },
      { status: 500 }
    );
  }
}
