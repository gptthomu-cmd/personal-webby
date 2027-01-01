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
    <div className="inline-flex flex-wrap items-center gap-2 border border-[rgba(244,241,234,0.14)] bg-[#141412] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#8E8B82]">
      <span className="h-2 w-2 bg-[#D4A359]" />
      <span className="text-[#F4F1EA]">
        {locale === "ml"
          ? "അന്വേഷണങ്ങൾ സ്വീകരിക്കുന്നു"
          : "Accepting Enquiries"}
      </span>
      <span aria-hidden="true">·</span>
      <span>
        {istTime ? `${istTime} IST` : "Thodupuzha, IN"}
      </span>
    </div>
  );
}
