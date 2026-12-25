"use client";

import { useEffect, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_/";

interface TextScrambleProps {
  text: string;
  className?: string;
}

export function TextScramble({ text, className }: TextScrambleProps) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    const totalFrames = text.length * 2;
    const interval = setInterval(() => {
      frame += 1;
      const resolvedCount = Math.floor(frame / 2);
      const scrambled = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "·") return char;
          if (idx < resolvedCount) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplay(scrambled);
      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplay(text);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [text]);

  return <span className={className}>{display}</span>;
}
