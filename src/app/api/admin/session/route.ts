import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminSecrets,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

export async function GET() {
  const { passcode, secret } = getAdminSecrets();
  if (!passcode || !secret) {
    return NextResponse.json({ configured: false, authenticated: false });
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) {
    return NextResponse.json({ configured: true, authenticated: false });
  }

  const valid = verifyAdminSessionToken(token, secret);
  return NextResponse.json({ configured: true, authenticated: valid });
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request.headers);
  if (checkRateLimit(`admin-session:${ip}`, 5, 15 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many login attempts. Please try again later." },
      { status: 429 }
    );
  }

  const { passcode, secret } = getAdminSecrets();
  if (!passcode || !secret) {
    return NextResponse.json(
      { error: "Admin portal is disabled until ADMIN_PASSCODE is configured." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const input = typeof body?.passcode === "string" ? body.passcode : "";

    const valid =
      input.length === passcode.length &&
      crypto.timingSafeEqual(Buffer.from(input), Buffer.from(passcode));

    if (!valid) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    const token = createAdminSessionToken(secret);
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
