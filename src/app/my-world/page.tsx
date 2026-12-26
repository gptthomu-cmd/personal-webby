import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MyWorldExplorer } from "@/components/world/MyWorldExplorer";
import { EcosystemGraph } from "@/components/world/EcosystemGraph";

export const metadata: Metadata = {
  title: "My World",
  description:
    "Interactive overview of THOMU's 12 domains: Entrepreneurship, Technology, AI, Business, Investing, Content Creation, Video Editing, Gaming, 3D Printing, Digital Systems, Automation, and Innovation.",
  alternates: { canonical: "/my-world" },
};

export default function MyWorldPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="12 Domains of Focus"
        title="My World"
        description="Every interest and discipline inside THOMU connects—from business operations and investing to AI orchestration, 3D printing, gaming, and visual storytelling."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6">
          <EcosystemGraph />
          <MyWorldExplorer />
        </div>
      </section>
    </div>
  );
}
