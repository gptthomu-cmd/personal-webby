import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "thomu_admin_session";
export const ADMIN_SESSION_TTL_MS = 8 * 60 * 60 * 1000;

export function getAdminSecrets() {
  const passcode = process.env.ADMIN_PASSCODE;
  const secret = process.env.ADMIN_SESSION_SECRET || passcode;
  return { passcode, secret };
}

function signToken(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

export function createAdminSessionToken(secret: string): string {
  const exp = (Date.now() + ADMIN_SESSION_TTL_MS).toString();
  const sig = signToken(`thomu-admin-v2:${exp}`, secret);
  return `${exp}.${sig}`;
}

export function verifyAdminSessionToken(token: string, secret: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [expStr, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expected = signToken(`thomu-admin-v2:${expStr}`, secret);
  return (
    sig.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
  );
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const { passcode, secret } = getAdminSecrets();
  if (!passcode || !secret) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  return verifyAdminSessionToken(token, secret);
}
