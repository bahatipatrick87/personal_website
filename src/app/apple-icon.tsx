import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone/iPad: the "PB" monogram on navy. */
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
          background: "linear-gradient(135deg, #13285b 0%, #1e40af 100%)",
          color: "#ffffff",
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: -4,
        }}
      >
        PB
      </div>
    ),
    size,
  );
}
