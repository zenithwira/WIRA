import { ImageResponse } from "next/og";

export const alt = "WIRA Digital Studio — Designed to Make an Impact.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#111318", color: "#EEF0F3" }}>
        <svg width="190" height="99" viewBox="0 0 385 200">
          <polygon points="0,0 82,0 224,158 180,200" fill="#B7C1CC" />
          <polygon points="135,0 217,0 296,88 252,130" fill="#B7C1CC" />
          <polygon points="267,0 385,0 326,64" fill="#3153CE" />
        </svg>
        <div style={{ marginTop: 56, fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>WIRA Digital Studio</div>
        <div style={{ marginTop: 18, fontSize: 40, color: "#B7C1CC" }}>Designed to Make an Impact.</div>
      </div>
    ),
    size,
  );
}
