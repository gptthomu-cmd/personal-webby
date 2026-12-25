import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers, Target } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";
import { Badge } from "@/components/ui/Badge";
import { AbstractVisual } from "@/components/ui/AbstractVisual";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} | THOMU`,
      description: project.description,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS.filter(
    (p) => p.slug !== project.slug && p.category === project.category
  ).slice(0, 2);

  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.name,
        description: project.description,
        url: `${baseUrl}/projects/${project.slug}`,
        author: { "@type": "Person", name: SITE_CONFIG.fullName },
        keywords: project.technologies.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${baseUrl}/projects` },
          { "@type": "ListItem", position: 3, name: project.name, item: `${baseUrl}/projects/${project.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#0D0F12] py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 font-mono text-xs text-[#929DAA]">
          <Link href="/" className="hover:text-[#00D9FF]">Home</Link>
          <span>/</span>
          <Link href="/projects" className="hover:text-[#00D9FF]">Projects</Link>
          <span>/</span>
          <span className="text-[#F5F7FA]">{project.name}</span>
        </nav>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-[#929DAA] transition hover:text-[#00D9FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Projects
        </Link>

        {/* Header */}
        <div className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant={project.accent}>{project.status}</Badge>
            <Badge variant="neutral">{project.category}</Badge>
            <span className="font-mono text-xs text-[#929DAA]">
              {project.timeline}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-5xl">
            {project.name}
          </h1>

          <p className="text-lg leading-relaxed text-[#929DAA]">
            {project.description}
          </p>
        </div>

        {/* Cover Visual */}
        <div className="mt-10">
          <AbstractVisual
            pattern={project.visualPattern}
            accent={project.accent}
            label={`${project.name} // ${project.status}`}
            className="h-64 w-full sm:h-80"
          />
        </div>

        {/* Details Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[#00D9FF]">
              <Target className="h-4 w-4" />
              <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                Objectives
              </h2>
            </div>
            <ul className="mt-4 space-y-3">
              {project.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-sm text-[#929DAA]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D9FF]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[#00BFA6]">
              <CheckCircle2 className="h-4 w-4" />
              <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                Key Features
              </h2>
            </div>
            <ul className="mt-4 space-y-3">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[#929DAA]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00BFA6]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stack & Links */}
        <div className="glass-panel mt-6 flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <div className="flex items-center gap-2 text-[#D6B46A]">
              <Layers className="h-4 w-4" />
              <h2 className="font-mono text-xs uppercase tracking-[0.2em]">
                Technologies &amp; Concepts
              </h2>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="neutral">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {project.links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {project.links.map((link) =>
                link.external ? (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/15 px-4 py-2 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00D9FF]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 text-[#00D9FF]" />
                  </a>
                ) : (
                  <Link
                    key={link.url}
                    href={link.url}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/15 px-4 py-2 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00D9FF]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 text-[#00D9FF]" />
                  </Link>
                )
              )}
            </div>
          )}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-white/[0.06] pt-12">
            <h2 className="text-xl font-semibold text-[#F5F7FA]">
              Related in {project.category}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-[#F5F7FA]">{item.name}</h3>
                    <Badge variant={item.accent}>{item.status}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-[#929DAA]">{item.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
