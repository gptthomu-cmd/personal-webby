"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-[#8E8E93] transition hover:border-[#38BDF8]/50 hover:text-[#F5F5F7]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
          Link Copied
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5 text-[#38BDF8]" />
          Share
        </>
      )}
    </button>
  );
}
