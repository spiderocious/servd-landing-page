import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the Servd navy tile with the coral dot from the lockup. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1e3a8a", borderRadius: 16, position: "relative" }}>
        <div style={{ position: "absolute", top: 12, width: 12, height: 12, borderRadius: 6, background: "#ff5a1f" }} />
        <div style={{ marginTop: 14, width: 30, height: 16, borderRadius: "16px 16px 4px 4px", background: "#ffffff" }} />
      </div>
    ),
    size,
  );
}
