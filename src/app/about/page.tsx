import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { AbstractVisual } from "@/components/ui/AbstractVisual";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "The story, vision, philosophy, and approach of George S. Thomas (THOMU) — entrepreneur, technology builder, AI orchestrator, and creator.",
  alternates: { canonical: "/about" },
};

const BIO_SECTIONS = [
  {
    number: "01",
    title: "Who I Am",
    accent: "cyan" as const,
    content: [
      "I’m George S. Thomas—known online as Thomu (@thomudidnot)—an entrepreneur, systems builder, and creator based in Thodupuzha, Kerala.",
      "I lead the Nedumpurath Group (NKT Group), modernizing a trusted local business legacy through commercial infrastructure and clean mobility. Beyond business operations, I design private AI workflows, personal operating systems, and modern web applications, while exploring video editing, VFX, and 3D printing.",
      "My approach is simple: focus on one meaningful system at a time, keep the stack lean, and build things that compound over decades.",
    ],
  },
  {
    number: "02",
    title: "Roots & Legacy",
    accent: "teal" as const,
    content: [
      "Everything I build stands on the foundation laid by my grandfather, N.K. Thomas, who established the Nedumpurath Group in Thodupuzha. Rooted in the Nedumpurath and Kuzhalnadan families of Kerala, my goal is to carry that legacy forward—honoring its values while adapting it for the next generation.",
      "From a family background perspective, I am also the nephew of Mathew Kuzhalnadan, a public figure and politician from Kerala. While I deeply respect my family roots, my own identity, work, ventures, and ambitions remain completely independent—centered on entrepreneurship, technology systems, AI orchestration, and creative craft rather than politics.",
      "In loving memory of my parents, Saji Thomas and Mini Abraham.",
    ],
  },
  {
    number: "03",
    title: "My Vision",
    accent: "gold" as const,
    content: [
      "My vision is to build an interconnected ecosystem of businesses, intelligent digital systems, and creative platforms that compound over decades.",
      "I see AI not as a novelty, but as an orchestration layer—empowering small, focused teams and individual builders to operate with the precision and reach once reserved for large organizations.",
    ],
  },
  {
    number: "04",
    title: "My Interests",
    accent: "cyan" as const,
    content: [
      "My interests span Entrepreneurship, Artificial Intelligence, System Architecture, Automation, Self-Hosted Infrastructure, Business Operations, Investing, Content Creation, Video Editing, Gaming, and 3D Printing.",
      "Every one of these domains feeds into the others: gaming sharpens strategic thinking, video editing refines pacing and storytelling, 3D printing bridges digital design with physical reality, and AI orchestration ties the digital stack together.",
    ],
  },
  {
    number: "05",
    title: "My Approach to Building",
    accent: "teal" as const,
    content: [
      "I am more interested in AI orchestration, system architecture, automation, and building useful products than in writing boilerplate code for its own sake.",
      "My approach starts with defining the problem and the system boundary clearly, choosing modular tools that can evolve, keeping private data self-controlled, and iterating steadily from prototype to dependable asset.",
    ],
  },
  {
    number: "06",
    title: "My Philosophy",
    accent: "gold" as const,
    content: [
      "Everything I work on is anchored by one guiding line: “Dream in mind → Work in silence → Build with purpose → Leave a legacy.”",
      "Ambition without quiet discipline turns into noise. Quiet work without purpose turns into busywork. Purposeful building, sustained over years, is what leaves something meaningful behind.",
    ],
  },
  {
    number: "07",
    title: "My Long-Term Goals",
    accent: "cyan" as const,
    content: [
      "Over the long term, I aim to modernize and expand real-world ventures within NKT Group, launch durable digital products and AI systems under the THOMU ecosystem, build a respected creative presence, and allocate capital wisely into lasting assets.",
      "This website is designed to grow alongside that journey—documenting real work as it unfolds.",
    ],
  },
];

const PUBLIC_FAQS = [
  {
    question: "Who is THOMU (George S. Thomas)?",
    answer:
      "THOMU is the personal brand and digital headquarters of George S. Thomas (online handle: thomudidnot), an entrepreneur, technology builder, AI orchestrator, business operator, and digital creator based in Kerala, India.",
  },
  {
    question: "What does THOMU focus on building?",
    answer:
      "Rather than traditional software engineering, THOMU focuses on AI orchestration, interconnected personal and business systems (such as THOMU Life OS, My_AI_OS, Apex Creator OS, and THOMU Second Brain), automation, creative storytelling, and long-term business assets.",
  },
  {
    question: "What is NKT Groups in Thodupuzha?",
    answer:
      "Nedumpurath Group / NKT Groups is the family and entrepreneurial business ecosystem based in Thodupuzha, Kerala, encompassing NKT Vessels House (retail), Nedumpurath Towers (commercial property), and the NKT Charge Hub EV infrastructure initiative.",
  },
  {
    question: "What is THOMU's guiding philosophy?",
    answer:
      "Dream in mind → Work in silence → Build with purpose → Leave a legacy.",
  },
  {
    question: "How can I contact or collaborate with George S. Thomas?",
    answer:
      "You can reach out directly through the Contact page on this website or connect via verified profiles on LinkedIn, Instagram (@george.s.thomas), GitHub (@gptthomu-cmd), and X (@thomudidnot).",
  },
];

export default function AboutPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PUBLIC_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <SectionHeader
                eyebrow="Biography & Identity"
                title="George S. Thomas — THOMU"
                description="Entrepreneur, Technology Builder, AI Orchestrator, and Digital Creator based in Kerala, India."
                accent="cyan"
              />
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#929DAA]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#121820] px-3 py-1">
                  <MapPin className="h-3.5 w-3.5 text-[#00BFA6]" />
                  {SITE_CONFIG.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#121820] px-3 py-1 font-mono">
                  @{SITE_CONFIG.handle}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {SITE_CONFIG.roles.map((role) => (
                  <Badge key={role} variant="neutral">
                    {role}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <AbstractVisual
                pattern="orbital"
                accent="cyan"
                label="Identity Architecture // THOMU"
                className="h-64 w-full sm:h-72"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7 Structured Biography Sections */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
          {BIO_SECTIONS.map((section) => (
            <article
              key={section.number}
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant={section.accent}>{section.number}</Badge>
                <h2 className="text-2xl font-semibold tracking-tight text-[#F5F7FA]">
                  {section.title}
                </h2>
              </div>
              <div className="mt-4 space-y-3 text-base leading-relaxed text-[#929DAA]">
                {section.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}

          {/* Public FAQ for People & Search Engines */}
          <div className="space-y-4 pt-6">
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F7FA]">
              Public Profile &amp; Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {PUBLIC_FAQS.map((faq) => (
                <div key={faq.question} className="glass-panel rounded-2xl p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-[#F5F7FA]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#929DAA]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Next Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#121820] p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6B46A]">
                Continue Exploring
              </p>
              <h3 className="mt-1 text-xl font-semibold text-[#F5F7FA]">
                See the 12 domains &amp; active projects behind THOMU.
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/my-world"
                className="inline-flex items-center gap-2 rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/15 px-5 py-2.5 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00D9FF]"
              >
                Explore My World
                <ArrowRight className="h-4 w-4 text-[#00D9FF]" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#171E26] px-5 py-2.5 text-sm font-medium text-[#929DAA] transition hover:text-[#F5F7FA]"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
