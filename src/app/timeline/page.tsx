import type { Metadata } from "next";
import JourneyPage from "@/app/journey/page";

export const metadata: Metadata = {
  title: "Timeline — Journey & Evolution",
  description:
    "Chronological timeline of George S. Thomas (THOMU) — verified milestones, ventures, systems, and future direction.",
  alternates: { canonical: "/timeline" },
};

export default function TimelinePage() {
  return <JourneyPage />;
}
