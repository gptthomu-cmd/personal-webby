import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-4 py-24">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative z-10 max-w-lg text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
          404 // Route Not Found
        </span>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#F5F7FA] sm:text-5xl">
          Signal Lost in the System.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#929DAA]">
          The page or module you requested does not exist or has been relocated inside the THOMU digital ecosystem.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/15 px-5 py-2.5 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00D9FF] hover:bg-[#00D9FF]/25"
          >
            <ArrowLeft className="h-4 w-4 text-[#00D9FF]" />
            Return Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#121820] px-5 py-2.5 text-sm font-medium text-[#929DAA] transition hover:border-white/25 hover:text-[#F5F7FA]"
          >
            <Compass className="h-4 w-4" />
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
