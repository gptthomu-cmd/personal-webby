import { NextResponse } from "next/server";
import { SITE_LINKS } from "@/data/site-content";

export async function GET() {
  const vcf = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Thomas;George;S.;;",
    "FN:George S. Thomas (THOMU)",
    "ORG:Nedumpurath Group (NKT Group)",
    "TITLE:Managing Director & Systems Builder",
    `EMAIL;TYPE=INTERNET:${SITE_LINKS.email}`,
    `URL:${SITE_LINKS.canonicalDomain}`,
    `URL:${SITE_LINKS.socials.linkedin}`,
    "ADR;TYPE=WORK:;;Nedumpurath Towers, Idukki Road;Thodupuzha;Kerala;;India",
    "NOTE:Entrepreneur, Systems Builder, AI Orchestrator & Creator (thomudidnot)",
    "END:VCARD",
  ].join("\r\n");

  return new NextResponse(vcf, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="George-S-Thomas-THOMU.vcf"',
    },
  });
}
