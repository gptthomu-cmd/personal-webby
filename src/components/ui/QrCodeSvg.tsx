"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

export function QrCodeSvg({
  value,
  size = 160,
}: {
  value: string;
  size?: number;
}) {
  const [svgMarkup, setSvgMarkup] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toString(value, {
      type: "svg",
      width: size,
      margin: 1,
      color: {
        dark: "#F5F5F7",
        light: "#05050700",
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [value, size]);

  if (!svgMarkup) {
    return (
      <div
        style={{ width: size, height: size }}
        className="rounded-xl border border-white/10 bg-white/[0.03]"
      />
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-xl border border-white/10 bg-[#050507] p-2"
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
