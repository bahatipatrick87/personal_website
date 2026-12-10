import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Shared design for link-preview images (LinkedIn, WhatsApp, X, Slack).
 * Navy card with the site name, a large title and a short subtitle.
 */
export function ogCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #13285b 0%, #1e40af 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#ffffff",
              color: "#13285b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            PB
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>Patrick Bahati</div>
            <div style={{ fontSize: 22, color: "#bfdbfe" }}>Data Scientist · Messina, Italy</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#93c5fd" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 48 ? 56 : 66, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5 }}>
            {title}
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.4, color: "rgba(255,255,255,0.85)", maxWidth: 980 }}>{subtitle}</div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#bfdbfe" }}>personal-website-hnyb.vercel.app</div>
      </div>
    ),
    OG_SIZE,
  );
}
