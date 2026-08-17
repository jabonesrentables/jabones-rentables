import { ImageResponse } from "next/og";
import { SITE } from "@/lib/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage:
            "linear-gradient(135deg, #f6f3fb 0%, #fdf3f5 55%, #fffdf9 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#8a68b8",
            marginBottom: 24,
          }}
        >
          {SITE.name}
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 600,
            color: "#2b2733",
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.2,
          }}
        >
          Encuentra la formación adecuada para ti
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 24,
            color: "#6f697a",
          }}
        >
          Jabonería artesanal · Ebook · Curso · Academia
        </div>
      </div>
    ),
    { ...size }
  );
}
