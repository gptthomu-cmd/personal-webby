"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function AvailabilityBadge() {
  const { locale } = useLanguage();
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("");
      }
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-[11px] text-[#8E8E93]">
      <span className="h-2 w-2 rounded-full bg-[#14B8A6] shadow-[0_0_8px_rgba(20,184,166,0.65)]" />
      <span className="text-[#F5F5F7]">
        {locale === "ml"
          ? "അന്വേഷണങ്ങൾ സ്വീകരിക്കുന്നു"
          : "Accepting Enquiries"}
      </span>
      <span aria-hidden="true">·</span>
      <span className="font-mono">
        {istTime ? `Thodupuzha ${istTime} IST` : "Thodupuzha, Kerala (IST)"}
      </span>
    </div>
  );
}
