import { ImageResponse } from "next/og";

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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#0B0B0A",
          color: "#F4F1EA",
          fontFamily: "Georgia, serif",
          border: "1px solid rgba(244, 241, 234, 0.14)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "14px",
            letterSpacing: "0.2em",
            color: "#D4A359",
            fontFamily: "monospace",
          }}
        >
          <span>THODUPUZHA, KERALA · IN</span>
          <span>NEDUMPURATH GROUP</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "88px",
              lineHeight: 0.94,
              letterSpacing: "-0.03em",
              color: "#F4F1EA",
            }}
          >
            George S. Thomas
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#8E8B82",
              fontFamily: "sans-serif",
            }}
          >
            Managing Director, Nedumpurath Group · Systems Builder · Creator
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 241, 234, 0.14)",
            paddingTop: "24px",
            fontSize: "16px",
            letterSpacing: "0.14em",
            color: "#8E8B82",
            fontFamily: "monospace",
          }}
        >
          <span>GEORGESTHOMAS.IN</span>
          <span style={{ color: "#D4A359" }}>THOMUDIDNOT</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
