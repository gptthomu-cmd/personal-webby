import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { IdentityClient } from "@/components/identity/IdentityClient";

export const metadata: Metadata = {
  title: "Digital Identity — Verified Profiles & Brand",
  description:
    "Unified digital identity hub for George S. Thomas (THOMU / thomudidnot): verified social profiles, brand tokens, and downloadable public biography.",
  alternates: { canonical: "/identity" },
};

export default function IdentityPage() {
  return (
    <div className="min-h-screen py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        <SectionHeader
          eyebrow="Unified Presence"
          title="My Digital Identity"
          description="Verified public profiles, copyable links, brand color tokens, and an official public biography for George S. Thomas (THOMU / thomudidnot)."
          accent="cyan"
        />
        <IdentityClient />
      </div>
    </div>
  );
}
