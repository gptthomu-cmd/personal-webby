import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_Malayalam } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { SceneWrapper } from "@/components/three/SceneWrapper";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { BackToTop } from "@/components/ui/BackToTop";
import { getSiteUrl } from "@/lib/site-url";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const notoMalayalam = Noto_Sans_Malayalam({
  variable: "--font-noto-malayalam",
  subsets: ["malayalam", "latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050507",
  colorScheme: "dark",
};

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "George S. Thomas — Nedumpurath Group & Systems Builder",
    template: "%s | George S. Thomas",
  },
  description:
    "Managing Director at Nedumpurath Group in Thodupuzha, Kerala. Building EV charging infrastructure, self-hosted AI systems, and digital craft.",
  keywords: [
    "George S. Thomas",
    "THOMU",
    "thomudidnot",
    "Nedumpurath Group",
    "NKT Group",
    "NKT Charge Hub",
    "Nedumpurath Towers",
    "NKT Vessels House",
    "Thodupuzha",
    "AI Orchestration",
    "Systems Builder",
  ],
  authors: [{ name: "George S. Thomas", url: SITE_URL }],
  creator: "George S. Thomas (THOMU)",
  publisher: "Nedumpurath Group (NKT Group)",
  category: "Entrepreneurship & Technology",
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "ml-IN": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "George S. Thomas",
    title: "George S. Thomas — Nedumpurath Group & Systems Builder",
    description:
      "Managing Director at Nedumpurath Group in Thodupuzha, Kerala. Building EV charging infrastructure, self-hosted AI systems, and digital craft.",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@thomudidnot",
    title: "George S. Thomas",
    description:
      "Managing Director at Nedumpurath Group. EV infrastructure, self-hosted AI systems, and digital craft.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cfBeaconToken = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiSrc =
    process.env.NEXT_PUBLIC_UMAMI_SRC || "https://cloud.umami.is/script.js";
  const isVercel = Boolean(process.env.VERCEL || process.env.NEXT_PUBLIC_VERCEL_ENV);

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${notoMalayalam.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#050507] text-[#F5F5F7]">
        <JsonLd />
        <LanguageProvider>
          <SmoothScroll>
            <SceneWrapper />
            <div className="relative z-10 flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <SiteFooter />
              <BackToTop />
            </div>
          </SmoothScroll>
        </LanguageProvider>
        {isVercel && <Analytics />}
        {cfBeaconToken && (
          <Script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfBeaconToken })}
            strategy="afterInteractive"
          />
        )}
        {plausibleDomain && (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
        {umamiWebsiteId && (
          <Script
            defer
            data-website-id={umamiWebsiteId}
            src={umamiSrc}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
