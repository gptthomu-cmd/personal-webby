import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ARTICLES, getArticleBySlug } from "@/data/insights";
import { SITE_CONFIG } from "@/data/site";
import { Badge } from "@/components/ui/Badge";
import { ShareButton } from "@/components/ui/ShareButton";
import { ReadingProgress } from "@/components/ui/ReadingProgress";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      authors: [SITE_CONFIG.fullName],
      url: `/insights/${article.slug}`,
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        datePublished: article.publishedAt,
        author: { "@type": "Person", name: SITE_CONFIG.fullName },
        publisher: { "@type": "Person", name: SITE_CONFIG.brandName },
        mainEntityOfPage: `${baseUrl}/insights/${article.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Insights", item: `${baseUrl}/insights` },
          { "@type": "ListItem", position: 3, name: article.title, item: `${baseUrl}/insights/${article.slug}` },
        ],
      },
    ],
  };

  return (
    <article className="bg-[#050507]">
      <ReadingProgress />
      <div className="py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 font-mono text-xs text-[#929DAA]">
          <Link href="/" className="hover:text-[#00D9FF]">Home</Link>
          <span>/</span>
          <Link href="/insights" className="hover:text-[#00D9FF]">Insights</Link>
          <span>/</span>
          <span className="truncate text-[#F5F7FA]">{article.title}</span>
        </nav>
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-sm text-[#929DAA] transition hover:text-[#00D9FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Insights
        </Link>

        <header className="mt-8 space-y-5 border-b border-white/[0.06] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant={article.accent}>{article.category}</Badge>
            <span className="font-mono text-xs text-[#929DAA]">
              {article.publishedAt}
            </span>
            <span className="font-mono text-xs text-[#929DAA]">
              · {article.readingTime}
            </span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
            {article.title}
          </h1>
          <p className="text-lg leading-relaxed text-[#929DAA]">
            {article.excerpt}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  #{tag}
                </Badge>
              ))}
            </div>
            <ShareButton title={article.title} />
          </div>
        </header>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-[#F5F7FA]/90">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {related.length > 0 && (
          <div className="mt-16 border-t border-white/[0.06] pt-10">
            <h2 className="text-lg font-semibold text-[#F5F7FA]">
              More Insights
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <Badge variant={item.accent}>{item.category}</Badge>
                  <h3 className="mt-3 font-semibold text-[#F5F7FA]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#929DAA]">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      </div>
    </article>
  );
}
