/* eslint-disable jsx-a11y/alt-text */
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/lib/site";

/**
 * Link preview for WhatsApp, iMessage, Slack, Telegram, X, LinkedIn and Facebook.
 * Read at thumbnail size in group chats, so: few words, large type, one product shot.
 */
export const alt = "Servd: Fuller tables. Faster bills. A guest menu on a phone at Table 4, next to a paid order.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Sync reads keep this route prerendered at build time, so link crawlers get a static file.
const font = (name: string) => readFileSync(join(process.cwd(), "src/assets/fonts", name));
const svg = (src: Buffer) => `data:image/svg+xml;base64,${src.toString("base64")}`;
const brandFile = (name: string) => svg(readFileSync(join(process.cwd(), "public/brand", name)));
const dish = (name: string) => svg(readFileSync(join(process.cwd(), "public/illustrations", name)));

const ink = "#1f1d1a";
const muted = "#86847f";
const brand = "#1e3a8a";

/** Geist has no ₦ glyph, so draw it: an N with two bars. */
function Naira({ children, size }: { children: string; size: number }) {
  const bar = { position: "absolute", left: 0, width: size * 0.8, height: Math.max(1.5, size * 0.07), background: "currentColor" } as const;
  return (
    <div style={{ display: "flex", position: "relative", fontSize: size, lineHeight: 1.3 }}>
      <span style={{ marginLeft: size * 0.04 }}>N</span>
      <div style={{ ...bar, top: size * 0.58 }} />
      <div style={{ ...bar, top: size * 0.75 }} />
      <span style={{ marginLeft: size * 0.06 }}>{children}</span>
    </div>
  );
}

export default function OpengraphImage() {
  const medium = font("Geist-Medium.ttf");
  const regular = font("Geist-Regular.ttf");
  const logo = brandFile("servd-logo.svg");
  const soup = dish("dish-soup.svg");
  const dishes = [
    { img: dish("dish-jollof.svg"), name: "Party jollof", note: "With fried plantain", price: "4,500" },
    { img: dish("dish-suya.svg"), name: "Beef suya", note: "Yaji, onions, tomato", price: "3,800" },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          fontFamily: "Geist",
          fontWeight: 400,
          color: ink,
          background: "linear-gradient(135deg, #f5f7ff 10%, #ccdbfc 52%, #6b8ff2 100%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 720, padding: "64px 0 64px 68px" }}>
          <img src={logo} width={208} height={48} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 500, lineHeight: 1, letterSpacing: "-0.045em", color: "#0d1735" }}>
              <span>Fuller tables.</span>
              <span>Faster bills.</span>
            </div>
            <span style={{ marginTop: 26, fontSize: 32, lineHeight: 1.35, color: "#2b3657", maxWidth: 560 }}>
              QR ordering, kitchen screens and payouts for restaurants.
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ display: "flex", padding: "14px 26px", borderRadius: 99, background: brand, color: "#fff", fontSize: 28, fontWeight: 500 }}>
              {`Free for ${site.trialDays} days`}
            </span>
            <span style={{ marginLeft: 24, fontSize: 28, fontWeight: 500, color: brand }}>{site.domain}</span>
          </div>
        </div>

        {/* Guest phone, running off the bottom edge */}
        <div style={{ position: "absolute", left: 758, top: 62, width: 376, height: 700, display: "flex", padding: 11, borderRadius: 60, background: "#0f1a38" }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, borderRadius: 50, background: "#fff", padding: "62px 18px 0" }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 20, background: brand, color: "#fff", fontSize: 16 }}>PV</span>
              <span style={{ marginLeft: 11, flex: 1, fontSize: 19, fontWeight: 500 }}>Peppersoup Villa</span>
              <span style={{ display: "flex", padding: "5px 12px", borderRadius: 99, background: "#dce6fb", color: brand, fontSize: 16 }}>Table 4</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", marginTop: 18, height: 132, borderRadius: 22, paddingLeft: 18, background: "linear-gradient(126deg, #fcf2e8, #f7dbc7)", overflow: "hidden" }}>
              <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <span style={{ fontSize: 16, color: "#a4562a" }}>Chef&apos;s special</span>
                <span style={{ marginTop: 3, fontSize: 20, lineHeight: 1.2, fontWeight: 500 }}>Catfish pepper soup</span>
                <div style={{ display: "flex", marginTop: 5, fontWeight: 500 }}>
                  <Naira size={20}>6,500</Naira>
                </div>
              </div>
              <img src={soup} width={150} height={150} style={{ marginRight: -14 }} />
            </div>
            {dishes.map((d) => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", marginTop: 18 }}>
                <img src={d.img} width={60} height={60} />
                <div style={{ display: "flex", flexDirection: "column", marginLeft: 13, flex: 1 }}>
                  <span style={{ fontSize: 19, fontWeight: 500 }}>{d.name}</span>
                  <span style={{ fontSize: 15, color: muted }}>{d.note}</span>
                </div>
                <div style={{ display: "flex", fontWeight: 500 }}>
                  <Naira size={19}>{d.price}</Naira>
                </div>
              </div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 134, top: 22, width: 108, height: 30, borderRadius: 15, background: "#05070f" }} />
        </div>

        <div style={{ position: "absolute", left: 896, top: 508, display: "flex", alignItems: "center", padding: "16px 22px 16px 16px", borderRadius: 22, background: "#fff", boxShadow: "0 18px 40px rgba(13,23,53,0.28)" }}>
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: 16, background: "#dff3e7" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1f7a4a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 14 }}>
            <span style={{ fontSize: 22, fontWeight: 500 }}>Table 9 paid</span>
            <div style={{ display: "flex", color: muted }}>
              <Naira size={17}>14,800 by transfer</Naira>
            </div>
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
