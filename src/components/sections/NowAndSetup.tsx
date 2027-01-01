"use client";

import { useLanguage } from "@/context/LanguageContext";

export function NowAndSetup() {
  const { locale } = useLanguage();

  const horizons = [
    {
      period: "OCT 14, 2027 — Q4",
      title:
        locale === "ml"
          ? "പ്രവർത്തന അടിത്തറയും ERP സംയോജനവും"
          : "Operational Foundation & ERP Modernization",
      details:
        locale === "ml"
          ? "എൻ.കെ.ടി വെസൽസ് ഹൗസിലെ ബില്ലിംഗ്-ടു-ERP മാറ്റവും ഇ.വി. ചാർജിംഗ് ടെലിമെട്രി ഏകീകരണവും."
          : "Complete passive billing-to-ERP transition at NKT Vessels House, stabilize OCPP charger telemetry at NKT Charge Hub, and unify private nkt-fin-os double-entry reporting.",
    },
    {
      period: "2028",
      title:
        locale === "ml"
          ? "ഹൈബ്രിഡ് ഓട്ടോമേഷനും പ്രാദേശിക അടിസ്ഥാന സൗകര്യവും"
          : "Hybrid Automation & Infrastructure Scaling",
      details:
        locale === "ml"
          ? "ഉബുണ്ടു സെർവർ + n8n + പ്രൈവറ്റ് AI വർക്ക്‌ഫ്ലോകൾ ബിസിനസ്സ് പ്രവർത്തനങ്ങളുമായി ബന്ധിപ്പിക്കുന്നു."
          : "Expand Tailscale-isolated n8n and local Ollama workflows for inventory alerts, automated daily briefings, and commercial property operations at Nedumpurath Towers.",
    },
    {
      period: "2029",
      title:
        locale === "ml"
          ? "ദീർഘകാല ആസ്തികളും ഡിജിറ്റൽ പ്ലാറ്റ്‌ഫോമും"
          : "Compounding Assets & Ecosystem Maturity",
      details:
        locale === "ml"
          ? "നെടുമ്പുറത്ത് ഗ്രൂപ്പ് സംരംഭങ്ങളുടെ വികസനവും സ്വതന്ത്ര ഡിജിറ്റൽ ഉൽപ്പന്നങ്ങളുടെ നിർമ്മാണവും."
          : "Scale clean mobility and commercial ventures in Kerala while maturing THOMU Second Brain and independent digital software assets.",
    },
  ];

  return (
    <section
      id="roadmap"
      className="border-b border-[rgba(244,241,234,0.10)] bg-[#0B0B0A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8B82]">
              06 / {locale === "ml" ? "ഭാവി രൂപരേഖ" : "ARCHITECTURAL ROADMAP"}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] tracking-[-0.02em] text-[#F4F1EA]">
              2027 – 2029
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#8E8B82]">
            {locale === "ml"
              ? "അടിസ്ഥാന സൗകര്യ വികസനവും ബിസിനസ്സ് ഓട്ടോമേഷനും ലക്ഷ്യമിട്ടുള്ള ഘട്ടം ഘട്ടമായുള്ള പദ്ധതി."
              : "Phased execution horizon anchored to October 14, 2027—prioritizing durable infrastructure, financial discipline, and private automation."}
          </p>
        </div>

        <div className="grid grid-cols-1 border-t border-l border-[rgba(244,241,234,0.10)] lg:grid-cols-3">
          {horizons.map((step) => (
            <div
              key={step.period}
              className="border-r border-b border-[rgba(244,241,234,0.10)] bg-[#141412]/50 p-6 sm:p-8"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A359]">
                {step.period}
              </p>
              <h3 className="font-display mt-4 text-2xl text-[#F4F1EA] sm:text-3xl">
                {step.title}
              </h3>
              <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-[#8E8B82]">
                {step.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
