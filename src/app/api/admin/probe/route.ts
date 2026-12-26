import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSiteUrl } from "@/lib/site-url";

const PROBE_PATHS = [
  "/",
  "/about",
  "/ventures",
  "/projects",
  "/contact",
  "/sitemap.xml",
  "/rss.xml",
  "/robots.txt",
  "/llms.txt",
  "/api/health",
  "/api/vcard",
];

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const baseUrl = getSiteUrl();

  const results = await Promise.all(
    PROBE_PATHS.map(async (path) => {
      const start = Date.now();
      try {
        const res = await fetch(`${baseUrl}${path}`, {
          method: "GET",
          cache: "no-store",
        });
        return {
          path,
          status: res.status,
          ok: res.ok,
          ms: Date.now() - start,
        };
      } catch {
        return {
          path,
          status: 0,
          ok: false,
          ms: Date.now() - start,
        };
      }
    })
  );

  return NextResponse.json({
    baseUrl,
    checkedAt: new Date().toISOString(),
    results,
  });
}
