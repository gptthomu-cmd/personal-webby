import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { pingIndexNow } from "@/lib/indexnow";
import { SITE_LINKS } from "@/data/site-content";

export async function POST(request: NextRequest) {
  const secret = process.env.INDEXNOW_SECRET || process.env.ADMIN_PASSCODE;
  if (!secret) {
    return NextResponse.json(
      { error: "IndexNow endpoint is disabled until INDEXNOW_SECRET or ADMIN_PASSCODE is set." },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "");

  const valid =
    token.length === secret.length &&
    crypto.timingSafeEqual(Buffer.from(token), Buffer.from(secret));

  if (!valid) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_LINKS.canonicalDomain;
    const urls =
      Array.isArray(body?.urls) && body.urls.length > 0
        ? body.urls.filter((u: unknown): u is string => typeof u === "string")
        : [baseUrl, `${baseUrl}/about`, `${baseUrl}/projects`, `${baseUrl}/ventures`];

    const result = await pingIndexNow(urls, baseUrl);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
