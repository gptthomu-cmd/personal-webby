import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { pingIndexNow } from "@/lib/indexnow";
import { getSiteUrl } from "@/lib/site-url";

export async function POST(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => ({}));
    const baseUrl = getSiteUrl();
    const allowedOrigin = new URL(baseUrl).origin;

    const rawUrls =
      Array.isArray(body?.urls) && body.urls.length > 0
        ? body.urls
            .filter((u: unknown): u is string => typeof u === "string")
            .filter((u: string) => {
              try {
                return new URL(u).origin === allowedOrigin;
              } catch {
                return false;
              }
            })
            .slice(0, 50)
        : [];

    const urls =
      rawUrls.length > 0
        ? rawUrls
        : [
            baseUrl,
            `${baseUrl}/about`,
            `${baseUrl}/ventures`,
            `${baseUrl}/projects`,
            `${baseUrl}/insights`,
            `${baseUrl}/contact`,
            `${baseUrl}/identity`,
            `${baseUrl}/now`,
            `${baseUrl}/lab`,
          ];

    const result = await pingIndexNow(urls, baseUrl);
    return NextResponse.json({ ...result, submittedCount: urls.length });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
