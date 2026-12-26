export function getSiteUrl(fallback = "https://georgesthomas.in"): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : fallback);
  return raw.replace(/\/$/, "");
}
