import { DemoButton } from "@/components/demo/demo-button";
import { tall, wide, type Grid } from "@/components/sections/footer-scenes";
import { kitchenTypes } from "@/components/sections/kitchen-types";
import { Logo } from "@/components/ui/logo";
import { Year } from "@/components/ui/year";
import { navLinks } from "@/lib/nav-links";

const ink = { stroke: "#1e3a8a", strokeWidth: 0.5, strokeLinecap: "round" as const };
const accent = { ...ink, stroke: "#ff5a1f" };

/** The dotted grid with five scenes that take turns, and the orange line that sweeps between them. */
function Dots({ grid, className }: { grid: Grid; className: string }) {
  const { cols, rows, scenes } = grid;
  const box = `0 0 ${cols} ${rows}`;
  const id = `dot${cols}`;
  const sweep = Array.from({ length: rows }, (_, y) => `M0.5 ${y + 0.5}h0`).join("");
  return (
    <div aria-hidden className={`ft-dots ${className}`}>
      <svg viewBox={box}>
        <defs>
          <pattern id={id} width="1" height="1" patternUnits="userSpaceOnUse">
            <circle cx=".5" cy=".5" r=".25" fill="#d2d6e2" />
          </pattern>
        </defs>
        <rect width={cols} height={rows} fill={`url(#${id})`} />
      </svg>
      {scenes.map((s, i) => (
        <svg key={i} viewBox={box} className={`ft-scn n${i}`}>
          <path d={s.ink} {...ink} />
          {s.accent && <path d={s.accent} {...accent} />}
          {s.lid && (
            <g className="lid">
              <path d={s.lid[0]} {...ink} />
              <path d={s.lid[1]} {...accent} />
            </g>
          )}
          {s.steam && (
            <>
              <g className="ft-st a">
                <path d={s.steam[0]} {...accent} />
              </g>
              <g className="ft-st b">
                <path d={s.steam[1]} {...accent} />
              </g>
            </>
          )}
        </svg>
      ))}
      <svg viewBox={box} className="ft-swp">
        <path d={sweep} {...accent} />
      </svg>
    </div>
  );
}

export function Footer() {
  const link = "flex min-h-11 items-center";
  return (
    <footer className="px-[clamp(12px,2.8vw,40px)] pt-[clamp(12px,1.6vw,24px)] pb-[clamp(12px,2.8vw,40px)]">
      <div className="mx-auto box-border max-w-[1360px] overflow-hidden rounded-[32px] bg-[#f4f5f9] pt-[clamp(28px,3vw,44px)] pb-[clamp(22px,3vw,40px)]">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-9 px-[clamp(22px,3vw,40px)]">
          <a href="#top" aria-label="Servd, back to top" className="block">
            <Logo width={236} className="max-[599px]:w-[168px]" />
          </a>
          <nav aria-label="Footer" className="grid grid-cols-[repeat(2,minmax(0,190px))] gap-x-6 max-[599px]:w-full max-[599px]:grid-cols-2">
            <div className="flex flex-col items-start">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className={`${link} text-[17px] font-medium tracking-[-0.01em] text-ink`}>
                  {l.label}
                </a>
              ))}
              <DemoButton className={`${link} cursor-pointer text-left text-[17px] font-medium tracking-[-0.01em] text-ink`}>Book a demo</DemoButton>
            </div>
            <div className="flex flex-col items-start">
              {kitchenTypes.map((k) => (
                <a key={k.id} href={`#${k.id}`} className={`${link} text-[15px] text-ink-2`}>
                  {k.title}
                </a>
              ))}
            </div>
          </nav>
        </div>
        <p className="mt-[clamp(32px,4vw,56px)] px-[clamp(22px,3vw,40px)] text-[15px] leading-normal text-ink-2">
          © <Year /> Servd. All rights reserved.
        </p>
        <div className="mt-[clamp(24px,3vw,40px)] px-[clamp(22px,3vw,40px)]">
          <Dots grid={wide} className="block max-[599px]:hidden" />
          <Dots grid={tall} className="ft-tall hidden max-[599px]:block" />
        </div>
      </div>
    </footer>
  );
}
