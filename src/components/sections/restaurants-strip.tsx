const names = [
  "Peppersoup Villa",
  "Suya Republic",
  "The Ofada Room",
  "MAMA PUT & CO",
  "Lekki Grill House",
  "Zobo Bar",
  "Jollof Junction",
];

/** "Restaurants strip" — infinite marquee of partner names. */
export function RestaurantsStrip() {
  return (
    <section aria-label="Restaurants using Servd" className="flex flex-col items-center gap-6 pb-2 pt-16 lg:pt-[88px]">
      <p className="container-page text-center text-body-sm text-muted">
        Placeholder names. Swap in your launch partners.
      </p>
      <div
        className="group relative w-full max-w-[1336px] overflow-hidden [--marquee-gap:56px]"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee gap-[var(--marquee-gap)] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 || undefined}
              className="flex shrink-0 items-center gap-[var(--marquee-gap)] text-[21px] leading-[25px] font-medium tracking-[-0.02em] whitespace-nowrap text-muted"
            >
              {names.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
