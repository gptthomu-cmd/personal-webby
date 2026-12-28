import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSiteUrl } from "@/lib/site-url";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export interface AdminEnquiry {
  id: string;
  reference_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  category: string;
  message: string;
  status: string;
  internal_notes: string | null;
  created_at: string;
}

export interface AdminAuditLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  result: string;
  created_at: string;
}

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();

  const capabilities = {
    mailConfigured: Boolean(
      process.env.RESEND_API_KEY ||
        (process.env.SMTP_USER && process.env.SMTP_PASS)
    ),
    supabaseConfigured: Boolean(supabase),
    turnstileConfigured: Boolean(process.env.TURNSTILE_SECRET_KEY),
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    indexNowConfigured: true,
  };

  let enquiries: AdminEnquiry[] = [];
  let auditLogs: AdminAuditLog[] = [];
  let enquiriesError: string | null = null;

  if (supabase) {
    try {
      const [enqRes, logRes] = await Promise.all([
        supabase
          .from("contact_enquiries")
          .select(
            "id, reference_id, name, email, phone, category, message, status, internal_notes, created_at"
          )
          .order("created_at", { ascending: false })
          .limit(30),
        supabase
          .from("website_audit_logs")
          .select("id, actor, action, target, result, created_at")
          .order("created_at", { ascending: false })
          .limit(15),
      ]);

      if (enqRes.error) {
        enquiriesError = enqRes.error.message;
      } else if (Array.isArray(enqRes.data)) {
        enquiries = enqRes.data as AdminEnquiry[];
      }

      if (!logRes.error && Array.isArray(logRes.data)) {
        auditLogs = logRes.data as AdminAuditLog[];
      }
    } catch {
      enquiriesError = "Unable to query Supabase enquiries.";
    }
  }

  return NextResponse.json({
    siteUrl: getSiteUrl(),
    contactToEmail:
      process.env.CONTACT_TO_EMAIL || "thomuthomus@gmail.com",
    deployment: {
      env: process.env.VERCEL_ENV || process.env.NODE_ENV || "development",
      region: process.env.VERCEL_REGION || "local",
      commitSha: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local",
      commitRef: process.env.VERCEL_GIT_COMMIT_REF || "main",
      commitMessage: process.env.VERCEL_GIT_COMMIT_MESSAGE || "",
      nodeVersion: process.version,
    },
    capabilities,
    enquiries,
    auditLogs,
    enquiriesError,
  });
}
