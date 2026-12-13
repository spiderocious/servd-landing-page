/** The Servd symbol in white on navy, for favicons and app icons (rendered by next/og). */
const symbol = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 24"><path d="M7.719 3.789c.983 0 1.781-.848 1.781-1.894S8.702 0 7.719 0 5.938.848 5.938 1.895s.797 1.894 1.781 1.894Z" fill="#FF5A1F"/><path d="M0 13.263c0-2.177.813-4.266 2.261-5.806a7.48 7.48 0 0 1 10.916 0c1.447 1.54 2.26 3.629 2.26 5.806H0ZM3.563 15.79c0 2.177.813 4.265 2.26 5.805a7.48 7.48 0 0 0 10.916 0C18.187 20.055 19 17.967 19 15.79H3.563Z" fill="#fff"/></svg>`;

export function BrandTile({ size, rounded }: { size: number; rounded: boolean }) {
  const h = Math.round(size * 0.62);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1e3a8a", borderRadius: rounded ? size * 0.22 : 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={`data:image/svg+xml;base64,${Buffer.from(symbol).toString("base64")}`} width={Math.round((h * 19) / 24)} height={h} />
    </div>
  );
}
