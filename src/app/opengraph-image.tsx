import { ImageResponse } from "next/og";
import siteData from "@/data/products.json";

export const runtime = "edge";
export const alt = `${siteData.brandName} — ${siteData.niche}`;
export const size = { width: 1200, height: 630 };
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
          background: "linear-gradient(135deg, #0c0a09 0%, #1c1917 65%, #292524 100%)",
          color: "#fafaf9",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            background: "rgba(245, 158, 11, 0.16)",
            border: "1px solid rgba(245, 158, 11, 0.35)",
            color: "#fcd34d",
            padding: "10px 24px",
            borderRadius: "999px",
            fontSize: "22px",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            alignSelf: "flex-start",
          }}
        >
          {siteData.niche}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "72px", fontWeight: 900, lineHeight: 1.08 }}>
            {siteData.brandName}
          </div>
          <div style={{ fontSize: "30px", color: "#d6d3d1", lineHeight: 1.35, maxWidth: "960px" }}>
            {siteData.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#a8a29e",
          }}
        >
          <span>{siteData.products.length} Curated Reviews &amp; Buying Guide</span>
          <span style={{ color: "#fbbf24", fontWeight: 700 }}>Independent Picks →</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
