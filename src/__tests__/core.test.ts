import { describe, expect, it } from "vitest";
import { checkRateLimit, getClientIp } from "../lib/rate-limit";
import {
  createAdminSessionToken,
  verifyAdminSessionToken,
} from "../lib/admin-auth";
import { detectSocialPlatform } from "../lib/social-importer";
import { getSiteUrl } from "../lib/site-url";

describe("rate-limit", () => {
  it("allows up to maxRequests then blocks within window", () => {
    const key = `test-rl-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60_000)).toBe(false);
    expect(checkRateLimit(key, 2, 60_000)).toBe(false);
    expect(checkRateLimit(key, 2, 60_000)).toBe(true);
  });

  it("extracts first IP from x-forwarded-for", () => {
    const headers = new Headers({
      "x-forwarded-for": "203.0.113.10, 10.0.0.1",
    });
    expect(getClientIp(headers)).toBe("203.0.113.10");
  });
});

describe("admin-auth", () => {
  it("creates and verifies HMAC-SHA256 session tokens", () => {
    const secret = "test-secret-1234";
    const token = createAdminSessionToken(secret);
    expect(verifyAdminSessionToken(token, secret)).toBe(true);
    expect(verifyAdminSessionToken(token, "wrong-secret")).toBe(false);
    expect(verifyAdminSessionToken("invalid.token", secret)).toBe(false);
  });
});

describe("social-importer", () => {
  it("detects platform and username from public URLs", () => {
    expect(detectSocialPlatform("https://github.com/gptthomu-cmd")).toEqual({
      platform: "GitHub",
      username: "gptthomu-cmd",
      profileUrl: "https://github.com/gptthomu-cmd",
    });
    expect(
      detectSocialPlatform("https://in.linkedin.com/in/george-s-thomas-a64b91405")
    ).toMatchObject({
      platform: "LinkedIn",
      username: "george-s-thomas-a64b91405",
    });
    expect(detectSocialPlatform("https://x.com/thomudidnot")).toMatchObject({
      platform: "X",
      username: "thomudidnot",
    });
  });

  it("blocks private/localhost URLs (SSRF guard)", () => {
    expect(() => detectSocialPlatform("http://127.0.0.1:3000")).toThrow();
    expect(() => detectSocialPlatform("http://localhost:8080")).toThrow();
    expect(() => detectSocialPlatform("http://192.168.1.1")).toThrow();
  });
});

describe("site-url", () => {
  it("returns fallback without trailing slash when env vars are unset", () => {
    expect(getSiteUrl("https://georgesthomas.in/")).toBe(
      "https://georgesthomas.in"
    );
  });
});
