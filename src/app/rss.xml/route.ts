import { NextResponse } from "next/server";
import { ARTICLES } from "@/data/insights";
import { SITE_CONFIG } from "@/data/site";

export async function GET() {
  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");
  const itemsXml = ARTICLES.map(
    (article) => `
    <item>
      <title><![CDATA[${article.title}]]></title>
      <link>${baseUrl}/insights/${article.slug}</link>
      <guid>${baseUrl}/insights/${article.slug}</guid>
      <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
      <description><![CDATA[${article.excerpt}]]></description>
    </item>`
  ).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>THOMU — Insights</title>
    <link>${baseUrl}/insights</link>
    <description>${SITE_CONFIG.heroDescription}</description>
    <language>en-us</language>${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
