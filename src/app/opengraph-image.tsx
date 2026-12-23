import { ImageResponse } from "next/og";

export const alt = "THOMU — George S. Thomas";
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
          backgroundColor: "#0D0F12",
          padding: "72px",
          color: "#F5F7FA",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              border: "2px solid rgba(0, 217, 255, 0.5)",
              backgroundColor: "#121820",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#00D9FF",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            TH
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "0.22em" }}>
              THOMU
            </span>
            <span style={{ fontSize: "14px", color: "#929DAA", letterSpacing: "0.12em" }}>
              GEORGE S. THOMAS · KERALA, INDIA
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "56px", fontWeight: 700, lineHeight: 1.1 }}>
            Building Ideas. Creating Systems. Shaping the Future.
          </div>
          <div style={{ fontSize: "24px", color: "#00D9FF" }}>
            Entrepreneur. Technology Builder. AI Orchestrator. Creator.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#D6B46A",
          }}
        >
          <span>Dream in mind → Work in silence → Build with purpose → Leave a legacy.</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
