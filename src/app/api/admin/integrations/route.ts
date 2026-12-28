import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export interface GoogleServiceStatus {
  id: string;
  name: string;
  purpose: string;
  status: "connected" | "verified" | "not_configured";
  requiredEnv: string[];
  notes: string;
}

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const hasOAuth = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  );
  const hasGa4 = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);
  const hasGscFile = true; // public/google329c3d530dc03d7c.html deployed & verified
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);

  const services: GoogleServiceStatus[] = [
    {
      id: "gsc",
      name: "Google Search Console",
      purpose: "Sitemap indexing, URL inspection, and crawl diagnostics",
      status: hasGscFile ? "verified" : "not_configured",
      requiredEnv: ["NEXT_PUBLIC_GSC_VERIFICATION"],
      notes:
        "HTML verification file google329c3d530dc03d7c.html is deployed; sitemap.xml & rss.xml verified.",
    },
    {
      id: "gemini",
      name: "Gemini AI (Google AI Studio)",
      purpose: "Powers public AI assistant & admin content helpers",
      status: hasGemini ? "connected" : "not_configured",
      requiredEnv: ["GEMINI_API_KEY"],
      notes: hasGemini
        ? "GEMINI_API_KEY is active on server."
        : "Falling back to deterministic public-index answers until GEMINI_API_KEY is set.",
    },
    {
      id: "google-signin",
      name: "Google Sign-In (Visitor OAuth)",
      purpose: "Optional visitor authentication (separate from owner services)",
      status: hasOAuth ? "connected" : "not_configured",
      requiredEnv: ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET"],
      notes: "Requires Google Cloud OAuth 2.0 Client credentials.",
    },
    {
      id: "ga4",
      name: "Google Analytics 4",
      purpose: "Optional GA4 measurement (site uses cookieless Vercel Analytics by default)",
      status: hasGa4 ? "connected" : "not_configured",
      requiredEnv: ["NEXT_PUBLIC_GA_MEASUREMENT_ID"],
      notes: "Not enabled by default to preserve zero-cookie privacy posture.",
    },
    {
      id: "drive",
      name: "Google Drive",
      purpose: "Document/asset sync & media backup",
      status: hasOAuth ? "connected" : "not_configured",
      requiredEnv: ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET"],
      notes: "Requires OAuth 2.0 drive.readonly scope.",
    },
    {
      id: "calendar",
      name: "Google Calendar",
      purpose: "Scheduling & availability sync",
      status: hasOAuth ? "connected" : "not_configured",
      requiredEnv: ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET"],
      notes: "Requires OAuth 2.0 calendar.readonly scope.",
    },
    {
      id: "sheets",
      name: "Google Sheets",
      purpose: "Structured enquiry/report export",
      status: hasOAuth ? "connected" : "not_configured",
      requiredEnv: ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET"],
      notes: "Requires OAuth 2.0 spreadsheets scope.",
    },
    {
      id: "gbp",
      name: "Google Business Profile",
      purpose: "NKT Charge Hub & Nedumpurath Towers business listing sync",
      status: "not_configured",
      requiredEnv: ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET"],
      notes: "Requires Google Business Profile API approval.",
    },
  ];

  return NextResponse.json({ services });
}
