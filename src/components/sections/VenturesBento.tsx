"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_LINKS } from "@/data/site-content";
import { cn } from "@/lib/utils";

type VentureKey = "charge-hub" | "towers" | "vessels" | "warehouse";

export function VenturesBento() {
  const { locale, t } = useLanguage();
  const [selected, setSelected] = useState<VentureKey>("charge-hub");

  // Interactive EV Charge Time Estimator state
  const [batteryKwh, setBatteryKwh] = useState<number>(50);
  const [startSoc, setStartSoc] = useState<number>(20);
  const [targetSoc, setTargetSoc] = useState<number>(80);
  const [chargerKw, setChargerKw] = useState<number>(90);

  const chargeHub = t.ventures.items.find((v) => v.id === "nkt-charge-hub");
  const towers = t.ventures.items.find((v) => v.id === "nedumpurath-towers");
  const vessels = t.ventures.items.find((v) => v.id === "nkt-vessels-house");

  const units: Array<{
    id: VentureKey;
    index: string;
    name: string;
    sector: string;
    status: string;
    location: string;
    description: string;
    specs: string[];
  }> = [
    {
      id: "charge-hub",
      index: "01",
      name: chargeHub?.name || "NKT Charge Hub",
      sector: locale === "ml" ? "ഇ.വി. അടിസ്ഥാന സൗകര്യം" : "EV Infrastructure · IonGrid",
      status: "OPERATIONAL · 2026",
      location: "Nedumpurath Towers, Thodupuzha City Centre",
      description:
        chargeHub?.description ||
        "Public EV fast-charging station at Nedumpurath Towers with a 90 kW dual-gun CCS2 DC fast charger and a 3.3 kW 16A AC plug.",
      specs: [
        "90 kW Dual-Gun CCS2 DC Fast Charger",
        "3.3 kW 16A AC Charging Point",
        "OCPP 1.6J / 2.0.1 Networked",
      ],
    },
    {
      id: "towers",
      index: "02",
      name: towers?.name || "Nedumpurath Towers",
      sector: locale === "ml" ? "വാണിജ്യ സമുച്ചയം" : "Commercial Real Estate",
      status: "ACTIVE",
      location: "Idukki Road, opp. Josco Jewellery, Thodupuzha",
      description:
        towers?.description ||
        "Commercial property located in Thodupuzha City Centre opposite Josco Jewellery.",
      specs: [
        "Prime City Centre Commercial Complex",
        "Retail & Office Tenancy",
        "Integrated EV Fast-Charging Forecourt",
      ],
    },
    {
      id: "vessels",
      index: "03",
      name: vessels?.name || "NKT Vessels House",
      sector: locale === "ml" ? "റീട്ടെയിൽ പാരമ്പര്യം" : "Legacy Retail & ERP Modernization",
      status: "MODERNIZING",
      location: "Market Road, Thodupuzha, Kerala",
      description:
        vessels?.description ||
        "Our flagship legacy retail business in Thodupuzha undergoing passive billing-to-ERP modernization.",
      specs: [
        "Multi-Decade Cookware & Brass Heritage",
        "Passive Billing-to-ERP Transition",
        "Inventory & Supplier Structuring",
      ],
    },
    {
      id: "warehouse",
      index: "04",
      name: locale === "ml" ? "തോമസ്സൺ വെയർഹൗസ്" : "Thomasson Warehouse",
      sector: locale === "ml" ? "ലോജിസ്റ്റിക്സ് & സംഭരണം" : "Logistics & Storage Operations",
      status: "OPERATIONAL",
      location: "Thodupuzha, Kerala",
      description:
        locale === "ml"
          ? "എൻ.കെ.ടി വെസൽസ് ഹൗസിന്റെ വിതരണവും സംഭരണ പ്രവർത്തനങ്ങളും പിന്തുണയ്ക്കുന്ന ലോജിസ്റ്റിക്സ് കേന്ദ്രം."
          : "Commercial warehousing and regional inventory distribution supporting NKT Vessels House retail operations.",
      specs: [
        "Bulk Retail Stock Management",
        "Regional Supply Continuity",
        "Structured Dispatch Workflows",
      ],
    },
  ];

  const activeUnit = units.find((u) => u.id === selected) || units[0];

  const validTarget = Math.max(targetSoc, startSoc + 5);
  const kwhNeeded = Math.max(0, (batteryKwh * (validTarget - startSoc)) / 100);
  // Real-world DC charging efficiency taper (~88% effective) vs AC (~92%)
  const effectiveKw = chargerKw >= 50 ? chargerKw * 0.88 : chargerKw * 0.92;
  const totalMinutes = Math.max(1, Math.round((kwhNeeded / effectiveKw) * 60));
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const formattedDuration =
    hours > 0 ? `${hours}h ${mins}m` : `${mins} min`;

  return (
    <section
      id="ventures"
      className="border-b border-[rgba(244,241,234,0.10)] bg-[#0B0B0A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8B82]">
              03 / {locale === "ml" ? "നെടുമ്പുറത്ത് ഗ്രൂപ്പ്" : "VENTURES · NEDUMPURATH GROUP"}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] tracking-[-0.02em] text-[#F4F1EA]">
              {t.ventures.title}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#8E8B82]">
            {t.ventures.intro}
          </p>
        </div>

        {/* Asymmetric 2-Column Magazine Layout */}
        <div className="grid grid-cols-1 border-t border-[rgba(244,241,234,0.10)] lg:grid-cols-12">
          {/* Left Column: Selectable Vertical Index */}
          <div className="divide-y divide-[rgba(244,241,234,0.10)] border-b border-[rgba(244,241,234,0.10)] lg:col-span-5 lg:border-b-0 lg:border-r">
            {units.map((unit) => {
              const isSelected = unit.id === selected;
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => setSelected(unit.id)}
                  className={cn(
                    "flex min-h-20 w-full items-start justify-between gap-4 px-2 py-6 text-left transition-colors sm:px-4",
                    isSelected
                      ? "bg-[#141412]"
                      : "hover:bg-[#141412]/50"
                  )}
                >
                  <div>
                    <p
                      className={cn(
                        "font-mono text-[11px] uppercase tracking-[0.12em]",
                        isSelected ? "text-[#D4A359]" : "text-[#8E8B82]"
                      )}
                    >
                      {unit.index} / {unit.status}
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl text-[#F4F1EA] sm:text-3xl">
                      {unit.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#8E8B82]">{unit.sector}</p>
                  </div>
                  <span
                    className={cn(
                      "mt-1 font-mono text-xs",
                      isSelected ? "text-[#D4A359]" : "text-[#8E8B82]"
                    )}
                  >
                    {isSelected ? "→" : ""}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Rich Detail Canvas + Live EV Estimator */}
          <div className="bg-[#141412] p-6 sm:p-10 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,241,234,0.10)] pb-4 font-mono text-[11px] uppercase tracking-[0.12em]">
              <span className="text-[#D4A359]">
                {activeUnit.index} / {activeUnit.sector}
              </span>
              <span className="text-[#8E8B82]">{activeUnit.location}</span>
            </div>

            <h3 className="font-display mt-6 text-3xl text-[#F4F1EA] sm:text-5xl">
              {activeUnit.name}
            </h3>

            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[#8E8B82]">
              {activeUnit.description}
            </p>

            <ul className="mt-6 grid gap-2 border-t border-[rgba(244,241,234,0.10)] pt-5 font-mono text-xs text-[#F4F1EA] sm:grid-cols-2">
              {activeUnit.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2">
                  <span className="text-[#D4A359]">/</span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            {activeUnit.id === "charge-hub" && (
              <>
                <div className="mt-6 flex flex-wrap gap-4">
                  <a
                    href={SITE_LINKS.chargeHub.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 border border-[#D4A359] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F4F1EA] transition hover:bg-[#D4A359] hover:text-[#0B0B0A]"
                  >
                    Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={SITE_LINKS.chargeHub.plugShare}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 border border-[rgba(244,241,234,0.2)] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F4F1EA] transition hover:border-[#D4A359] hover:text-[#D4A359]"
                  >
                    PlugShare
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Embedded EV Charge Time Estimator */}
                <div className="mt-8 border-t border-[rgba(244,241,234,0.12)] pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A359]">
                      {locale === "ml"
                        ? "ഇ.വി. ചാർജിംഗ് സമയ എസ്റ്റിമേറ്റർ"
                        : "EV Charge Time Estimator"}
                    </p>
                    <div className="flex gap-2">
                      {[90, 3.3].map((kw) => (
                        <button
                          key={kw}
                          type="button"
                          onClick={() => setChargerKw(kw)}
                          className={cn(
                            "min-h-12 border px-3 py-1 font-mono text-[11px] transition",
                            chargerKw === kw
                              ? "border-[#D4A359] text-[#D4A359]"
                              : "border-[rgba(244,241,234,0.15)] text-[#8E8B82] hover:text-[#F4F1EA]"
                          )}
                        >
                          {kw >= 50 ? "90 kW DC" : "3.3 kW AC"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="ev-battery"
                        className="flex justify-between font-mono text-[11px] text-[#8E8B82]"
                      >
                        <span>BATTERY</span>
                        <span className="text-[#F4F1EA]">{batteryKwh} kWh</span>
                      </label>
                      <input
                        id="ev-battery"
                        type="range"
                        min={30}
                        max={80}
                        step={5}
                        value={batteryKwh}
                        onChange={(e) => setBatteryKwh(Number(e.target.value))}
                        className="mt-2 w-full accent-[#D4A359]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ev-start"
                        className="flex justify-between font-mono text-[11px] text-[#8E8B82]"
                      >
                        <span>CURRENT SOC</span>
                        <span className="text-[#F4F1EA]">{startSoc}%</span>
                      </label>
                      <input
                        id="ev-start"
                        type="range"
                        min={5}
                        max={75}
                        step={5}
                        value={startSoc}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setStartSoc(v);
                          if (targetSoc <= v) setTargetSoc(Math.min(100, v + 10));
                        }}
                        className="mt-2 w-full accent-[#D4A359]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ev-target"
                        className="flex justify-between font-mono text-[11px] text-[#8E8B82]"
                      >
                        <span>TARGET SOC</span>
                        <span className="text-[#F4F1EA]">{validTarget}%</span>
                      </label>
                      <input
                        id="ev-target"
                        type="range"
                        min={20}
                        max={100}
                        step={5}
                        value={validTarget}
                        onChange={(e) => setTargetSoc(Number(e.target.value))}
                        className="mt-2 w-full accent-[#D4A359]"
                      />
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[rgba(244,241,234,0.08)] pt-4 font-mono">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.12em] text-[#8E8B82]">
                        Estimated Time
                      </p>
                      <p className="mt-1 text-xl text-[#D4A359]">
                        {formattedDuration}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.12em] text-[#8E8B82]">
                        Energy Delivered
                      </p>
                      <p className="mt-1 text-xl text-[#F4F1EA]">
                        {kwhNeeded.toFixed(1)} kWh
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
