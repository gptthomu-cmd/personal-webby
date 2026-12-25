import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#050507",
          border: "2px solid rgba(56,189,248,0.35)",
          borderRadius: "36px",
          color: "#F5F5F7",
          fontSize: "74px",
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        GT
      </div>
    ),
    { ...size }
  );
}
