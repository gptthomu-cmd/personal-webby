import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSiteUrl } from "@/lib/site-url";

export interface AdminEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  category: string;
  message: string;
  created_at: string;
}

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const capabilities = {
    mailConfigured: Boolean(
      process.env.RESEND_API_KEY ||
        (process.env.SMTP_USER && process.env.SMTP_PASS)
    ),
    supabaseConfigured: Boolean(supabaseUrl && supabaseKey),
    turnstileConfigured: Boolean(process.env.TURNSTILE_SECRET_KEY),
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    indexNowConfigured: true,
  };

  let enquiries: AdminEnquiry[] = [];
  let enquiriesError: string | null = null;

  if (supabaseUrl && supabaseKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false },
      });
      const { data, error } = await supabase
        .from("contact_enquiries")
        .select("id, name, email, phone, category, message, created_at")
        .order("created_at", { ascending: false })
        .limit(20);

      if (error) {
        enquiriesError = error.message;
      } else if (Array.isArray(data)) {
        enquiries = data as AdminEnquiry[];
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
    enquiriesError,
  });
}
