import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1e3a8a", position: "relative" }}>
        <div style={{ position: "absolute", top: 40, width: 30, height: 30, borderRadius: 15, background: "#ff5a1f" }} />
        <div style={{ marginTop: 40, width: 84, height: 44, borderRadius: "44px 44px 10px 10px", background: "#ffffff" }} />
      </div>
    ),
    size,
  );
}
