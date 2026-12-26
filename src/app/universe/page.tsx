import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ThomuUniverse3D } from "@/components/three/ThomuUniverse3D";

export const metadata: Metadata = {
  title: "THOMU UNIVERSE — Interactive 3D Ecosystem",
  description:
    "Interactive 3D representation of the THOMU ecosystem: Personal Systems, AI Systems, NKT Group Businesses, Projects, Creative Studio, Knowledge, and Future Ambitions.",
  alternates: { canonical: "/universe" },
};

export default function UniversePage() {
  return (
    <div className="min-h-screen py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        <SectionHeader
          eyebrow="Interactive 3D Ecosystem"
          title="THOMU UNIVERSE"
          description="Explore how THOMU's personal operating systems, AI core, NKT Group ventures, creative studio, and future ambitions connect in 3D space (with instant 2D fallback)."
          accent="cyan"
        />
        <ThomuUniverse3D />
      </div>
    </div>
  );
}
