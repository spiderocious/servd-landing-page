import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.shortTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [medium, regular, logo] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/Geist-Medium.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/Geist-Regular.ttf")),
    readFile(join(process.cwd(), "public/brand/servd-logo.svg"), "utf8"),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          fontFamily: "Geist",
          background: "linear-gradient(151deg, #f5f7ff 12%, #ccdbfc 45%, #6b8ff2 85%)",
        }}
      >
        <img src={logoSrc} width={208} height={48} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 500, lineHeight: 1, letterSpacing: "-0.045em", color: "#0d1735" }}>
            <span>Fuller tables.</span>
            <span>Faster bills.</span>
          </div>
          <div style={{ fontSize: 30, fontWeight: 400, color: "#0d1735", opacity: 0.8, maxWidth: 860, lineHeight: 1.35 }}>
            QR ordering, kitchen screens and next-day payouts for restaurants.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: medium, weight: 500, style: "normal" },
        { name: "Geist", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
