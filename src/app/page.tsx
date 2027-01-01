import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TimelineAndPrinciples } from "@/components/sections/TimelineAndPrinciples";
import { VenturesBento } from "@/components/sections/VenturesBento";
import { SystemsGrid } from "@/components/sections/SystemsGrid";
import { CreativeLab } from "@/components/sections/CreativeLab";
import { NowAndSetup } from "@/components/sections/NowAndSetup";
import { ContactFooter } from "@/components/sections/ContactFooter";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TimelineAndPrinciples />
      <VenturesBento />
      <SystemsGrid />
      <CreativeLab />
      <NowAndSetup />
      <ContactFooter />
    </>
  );
}
