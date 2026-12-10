/* eslint-disable @next/next/no-img-element */
/**
 * 22×22 icon frames from Figma ("Icon/QR", "Icon"…). Each vector keeps its
 * exported root size and sits at the exact offset Figma places it at.
 */
const icons = {
  qr: { src: "/icons/icon-qr.svg", w: 17.9667, h: 17.9667, x: 2.0167, y: 2.0167 },
  kitchen: { src: "/icons/icon-kitchen.svg", w: 19.8, h: 17.05, x: 1.1, y: 2.0167 },
  camera: { src: "/icons/icon-camera.svg", w: 16.1333, h: 14.3, x: 2.9333, y: 3.85 },
  naira: { src: "/icons/icon-naira.svg", w: 17.9667, h: 16.1334, x: 2.0167, y: 2.9333 },
} as const;

export type FeatureIconName = keyof typeof icons;

export function FeatureIcon({ name }: { name: FeatureIconName }) {
  const i = icons[name];
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-badge">
      <span className="relative block size-[22px]">
        <img src={i.src} alt="" width={i.w} height={i.h} className="absolute max-w-none" style={{ left: i.x, top: i.y }} />
      </span>
    </span>
  );
}
