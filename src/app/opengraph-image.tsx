import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.slogan}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #ffe4ef 0%, #fbd4e5 55%, #f6bad4 100%)",
        padding: "60px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFFDFB",
          borderRadius: "36px",
          padding: "56px 84px",
          boxShadow: "0 24px 60px rgba(200, 70, 125, 0.22)",
        }}
      >
        <div
          style={{
            backgroundColor: "#FFF0F6",
            borderRadius: "999px",
            padding: "8px 24px",
            fontSize: 22,
            fontWeight: 600,
            color: "#C92D6F",
            marginBottom: "22px",
          }}
        >
          Curated Lifestyle &amp; Gifts · Nairobi, Kenya
        </div>
        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            color: "#141115",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          Whimsy.ke
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            fontStyle: "italic",
            color: "#DF5390",
            marginTop: "14px",
          }}
        >
          &ldquo;Little things, big smiles.&rdquo;
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#594E5C",
            marginTop: "24px",
          }}
        >
          Pastel Bags · Ceramic Tableware · Stationery · Custom Gift Boxes
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
