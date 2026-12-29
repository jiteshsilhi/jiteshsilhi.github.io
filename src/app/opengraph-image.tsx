import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#111113",
        color: "#ecece8",
        padding: 80,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 26,
          letterSpacing: 3,
          color: "#8b8a85",
          textTransform: "uppercase",
        }}
      >
        {site.title}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 168,
          fontWeight: 600,
          letterSpacing: -9,
          lineHeight: 0.9,
        }}
      >
        {site.name}
        <span style={{ color: "#f08a5d" }}>.</span>
      </div>
      <div
        style={{ display: "flex", fontSize: 30, color: "#a3a29c", maxWidth: 820, lineHeight: 1.4 }}
      >
        C++ backend engineer building fast, dependable production systems.
      </div>
    </div>,
    size,
  );
}
