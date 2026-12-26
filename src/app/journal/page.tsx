import type { Metadata } from "next";
import InsightsPage from "@/app/insights/page";

export const metadata: Metadata = {
  title: "Journal — Ideas & Documentation",
  description:
    "THOMU Journal: technology notes, project logs, experiments, and reflections on AI orchestration and building systems.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return <InsightsPage />;
}
