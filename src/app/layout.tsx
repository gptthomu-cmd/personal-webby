import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { LoadingIntro } from "@/components/layout/LoadingIntro";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { AskThomuWidget } from "@/components/layout/AskThomuWidget";
import { SITE_CONFIG } from "@/data/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0D0F12",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "THOMU — George S. Thomas | Entrepreneur, Technology Builder & AI Orchestrator",
    template: "%s | THOMU",
  },
  description: SITE_CONFIG.heroDescription,
  keywords: [
    "THOMU",
    "George S. Thomas",
    "thomudidnot",
    "Entrepreneur",
    "Technology Builder",
    "AI Orchestrator",
    "Digital Creator",
    "Kerala",
    "India",
    "AI Systems",
    "NKT Group",
  ],
  authors: [{ name: SITE_CONFIG.fullName }],
  creator: SITE_CONFIG.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.domain,
    siteName: "THOMU",
    title: "THOMU — Building Ideas. Creating Systems. Shaping the Future.",
    description: SITE_CONFIG.heroDescription,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@thomudidnot",
    title: "THOMU — George S. Thomas",
    description: SITE_CONFIG.heroDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: SITE_CONFIG.fullName,
        alternateName: [SITE_CONFIG.brandName, SITE_CONFIG.handle],
        url: SITE_CONFIG.domain,
        description: SITE_CONFIG.heroDescription,
        jobTitle: "Entrepreneur, Technology Builder & AI Orchestrator",
        homeLocation: {
          "@type": "Place",
          name: "Kerala, India",
        },
        address: {
          "@type": "PostalAddress",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        affiliation: {
          "@type": "Organization",
          name: "Nedumpurath Group / NKT Groups",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Thodupuzha",
            addressRegion: "Kerala",
            addressCountry: "IN",
          },
        },
        knowsAbout: [
          "Entrepreneurship",
          "Artificial Intelligence",
          "AI Orchestration",
          "System Architecture",
          "Automation",
          "Digital Systems",
          "Business Operations",
          "Video Editing",
          "Digital Creation",
          "3D Printing",
          "Self-Hosted Infrastructure",
          "Investing",
          "EV Charging Infrastructure",
        ],
        sameAs: [
          "https://www.instagram.com/george.s.thomas/",
          "https://www.linkedin.com/in/george-s-thomas-a64b91405/",
          "https://github.com/gptthomu-cmd",
          "https://x.com/thomudidnot",
        ],
      },
      {
        "@type": "WebSite",
        name: "THOMU",
        url: SITE_CONFIG.domain,
        description: SITE_CONFIG.heroDescription,
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_CONFIG.domain.replace(/\/$/, "")}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0D0F12] text-[#F5F7FA]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LoadingIntro />
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <AskThomuWidget />
        <BackToTop />
      </body>
    </html>
  );
}
