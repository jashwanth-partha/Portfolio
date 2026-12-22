import { ImageResponse } from "next/og";

export const alt = "Jashwanth — Full-Stack Developer, AI/ML, Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          color: "#e9e9e4",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4 }}>JASHWANTH.</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1 }}>
            FULL-STACK
          </div>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1 }}>
            AI / ML DEVELOPER
          </div>
          <div style={{ fontSize: 32, marginTop: 28, color: "#b9b9b1" }}>
            Chennai · Freelance websites, e-commerce, RAG chatbots & automation
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#b9b9b1" }}>
          Software you can open and use.
        </div>
      </div>
    ),
    size,
  );
}
