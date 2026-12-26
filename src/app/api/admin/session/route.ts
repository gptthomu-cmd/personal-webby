import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const COOKIE_NAME = "thomu_admin_session";

function signToken(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

function getSecrets() {
  const passcode = process.env.ADMIN_PASSCODE;
  const secret = process.env.ADMIN_SESSION_SECRET || passcode;
  return { passcode, secret };
}

export async function GET() {
  const { passcode, secret } = getSecrets();
  if (!passcode || !secret) {
    return NextResponse.json({ configured: false, authenticated: false });
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) {
    return NextResponse.json({ configured: true, authenticated: false });
  }

  const expected = signToken("thomu-admin-v1", secret);
  const valid =
    token.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));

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

  const { passcode, secret } = getSecrets();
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

    const token = signToken("thomu-admin-v1", secret);
    const res = NextResponse.json({ ok: true });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8, // 8 hours
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
