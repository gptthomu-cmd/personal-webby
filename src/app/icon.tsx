import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          border: "1px solid rgba(255,255,255,0.18)",
          borderRadius: "8px",
          color: "#F5F5F7",
          fontSize: "14px",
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
