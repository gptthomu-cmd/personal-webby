import { ImageResponse } from "next/og";

export const alt = "George S. Thomas — Nedumpurath Group & Systems Builder";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050507",
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 80% 25%, rgba(56, 189, 248, 0.16), transparent 70%)",
          padding: "72px",
          color: "#F5F5F7",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "54px",
              height: "54px",
              borderRadius: "14px",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              backgroundColor: "rgba(255, 255, 255, 0.04)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F5F5F7",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            GT
          </div>
          <span style={{ fontSize: "16px", color: "#8E8E93", letterSpacing: "0.18em" }}>
            GEORGESTHOMAS.IN
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, letterSpacing: "-0.03em" }}>
            George S. Thomas
          </div>
          <div style={{ fontSize: "28px", color: "#38BDF8" }}>
            Nedumpurath Group · EV Infrastructure &amp; Systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#8E8E93",
          }}
        >
          <span>Thodupuzha, Kerala, India</span>
          <span>NKT Charge Hub · THOMU OS · Creative Lab</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
