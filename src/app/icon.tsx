import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export const dynamic = "force-static";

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
          background: "#6d4e96",
          borderRadius: 16,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ color: "#fffdf9", fontSize: 30, fontWeight: 700 }}>JR</div>
      </div>
    ),
    { ...size }
  );
}
