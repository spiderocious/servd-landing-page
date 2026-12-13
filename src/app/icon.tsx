import { ImageResponse } from "next/og";
import { BrandTile } from "@/lib/brand-mark";

/** 48 is the favicon Google shows in results; 192 and 512 are for the manifest and Organization logo. */
const sizes = [48, 192, 512];

export function generateImageMetadata() {
  return sizes.map((s) => ({ id: String(s), size: { width: s, height: s }, contentType: "image/png" }));
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  const s = Number(await id);
  return new ImageResponse(<BrandTile size={s} rounded={s < 512} />, { width: s, height: s });
}
