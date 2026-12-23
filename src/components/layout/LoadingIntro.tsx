"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LoadingIntro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("thomu_intro_seen");
    if (prefersReduced || seen) return;

    const showTimer = setTimeout(() => {
      setShow(true);
      sessionStorage.setItem("thomu_intro_seen", "1");
    }, 0);
    const hideTimer = setTimeout(() => setShow(false), 750);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0F12]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00D9FF]/40 bg-[#121820] font-mono text-base font-bold tracking-wider text-[#00D9FF] shadow-[0_0_30px_rgba(0,217,255,0.2)]">
              TH
            </div>
            <span className="font-mono text-xs tracking-[0.35em] text-[#929DAA]">
              THOMU // INITIALIZING
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
