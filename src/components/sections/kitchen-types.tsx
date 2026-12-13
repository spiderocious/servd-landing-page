"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/cn";

/** Absolutely placed scene asset at its exported root size. */
function Art({ src, x, y, w, h, className }: { src: string; x: number; y: number; w: number; h: number; className?: string }) {
  return (
    <img
      src={`/scenes/${src}.svg`}
      alt=""
      width={w}
      height={h}
      className={cn("absolute max-w-none transition-transform duration-700 ease-out-expo", className)}
      style={{ left: x, top: y, width: w, height: h }}
    />
  );
}

const lift = "group-hover:-translate-y-1.5 group-hover:rotate-[4deg]";

function FineDining() {
  return (
    <div className="absolute inset-0 bg-brand">
      <div className="absolute left-[45px] top-0 h-[375px] w-[210px] bg-[#22408f]" />
      <Art src="fd-soup" x={67} y={105} w={165} h={165} className="group-hover:rotate-[20deg]" />
      <Art src="fd-fork" x={27.48} y={122.76} w={17.28} h={132.48} />
      <Art src="fd-knife" x={246} y={117} w={30} h={144} />
      <Art src="fd-glass" x={210} y={36} w={60} h={60} className={lift} />
    </div>
  );
}

function QuickService() {
  return (
    <div className="absolute inset-0 bg-[#f4ede3]">
      <div className="absolute left-[33px] top-[60px] h-[255px] w-[234px] rounded-[27px] bg-[#2b3f8f]" />
      <div className="absolute left-[45px] top-[72px] h-[231px] w-[210px] rounded-[18px] bg-[#3557c4]" />
      <Art src="qs-jollof" x={57} y={90} w={138} h={138} className="group-hover:rotate-[-14deg]" />
      <Art src="qs-zobo" x={177} y={180} w={90} h={90} className={lift} />
      <div className="absolute left-[66px] top-[230.91px] flex h-[59.815px] w-[91.854px] items-center justify-center">
        <div className="relative h-[51px] w-[87px] flex-none -rotate-6 overflow-hidden rounded-md bg-white">
          <span className="absolute left-[9px] top-2.5 h-1 w-[51px] rounded-[2px] bg-[#c9c7c1]" />
          <span className="absolute left-[9px] top-5 h-1 w-[39px] rounded-[2px] bg-[#c9c7c1]" />
          <span className="absolute left-[9px] top-8 h-1.5 w-[66px] rounded-[3px] bg-brand" />
        </div>
      </div>
    </div>
  );
}

function BarsAndLounges() {
  return (
    <div className="absolute inset-0 bg-brand-deep">
      <div className="absolute left-0 top-[255px] h-[120px] w-[300px] bg-[#15224a]" />
      <Art src="bar-zobo-120" x={30} y={60} w={120} h={120} className={lift} />
      <Art src="bar-zobo-120" x={150} y={105} w={120} h={120} className="group-hover:-translate-y-1 group-hover:rotate-[-6deg]" />
      <Art src="bar-zobo-105" x={60} y={195} w={105} h={105} className={lift} />
      <Art src="bar-puff" x={165} y={225} w={114} h={114} className="group-hover:rotate-[12deg]" />
      <Art src="bar-stars" x={42} y={25.5} w={215.2} h={36.7} className="animate-pulse [animation-duration:3s]" />
    </div>
  );
}

function Hotels() {
  return (
    <div className="absolute inset-0 bg-badge">
      <div className="absolute left-[27px] top-[45px] h-[285px] w-[246px] rounded-[18px] bg-white/60" />
      <Art src="hotel-cloche" x={60} y={90} w={180} h={180} className="group-hover:-translate-y-2" />
      <div className="absolute left-[180px] top-[273px] h-[51px] w-[84px] overflow-hidden rounded-[9px] bg-brand">
        <span className="absolute left-3 top-3 h-[18px] w-[27px] rounded-[3px] bg-[#f2c94c]" />
        <span className="absolute left-3 top-[33px] text-[10px] leading-4 whitespace-nowrap text-white">Room 412</span>
      </div>
      <Art src="hotel-frame" x={44} y={283} w={62} h={32} />
    </div>
  );
}

function Cafes() {
  return (
    <div className="absolute inset-0 bg-[#f4ede3]">
      <Art src="cafe-frame" x={6} y={44} w={288} h={288} />
      <Art src="cafe-coffee" x={30} y={60} w={165} h={165} className="group-hover:rotate-[-10deg]" />
      <Art src="cafe-puff" x={135} y={180} w={144} h={144} className="group-hover:rotate-[10deg]" />
    </div>
  );
}

function FoodCourts() {
  return (
    <div className="absolute inset-0 bg-[#ccdbfc]">
      <div className="absolute left-0 top-[90px] h-[195px] w-[300px] bg-[#b7c9f7]" />
      <Art src="fc-suya" x={9} y={102} w={105} h={105} className={lift} />
      <Art src="fc-jollof" x={99} y={144} w={105} h={105} className="group-hover:rotate-[-12deg]" />
      <Art src="fc-soup" x={189} y={99} w={105} h={105} className={lift} />
      <Art src="fc-zobo" x={204} y={201} w={75} h={75} />
      <Art src="fc-puff" x={15} y={198} w={84} h={84} className="group-hover:rotate-[14deg]" />
    </div>
  );
}

/** Set `hidden` to take a kitchen type off the page without deleting its artwork. */
const kinds: { title: string; body: string; scene: ReactNode; hidden?: boolean }[] = [
  { title: "Fine dining", body: "Courses, add-ons and service charge on every bill", scene: <FineDining /> },
  { title: "Quick service", body: "Counter and table orders in one queue", scene: <QuickService />, hidden: true },
  { title: "Bars and lounges", body: "Tabs that guests settle from their phone", scene: <BarsAndLounges /> },
  { title: "Hotels", body: "Room service and the restaurant on one menu", scene: <Hotels /> },
  { title: "Cafés", body: "Fast reorders for the morning rush", scene: <Cafes /> },
  { title: "Food courts", body: "Every stall behind one table code", scene: <FoodCourts /> },
];

function ArrowButton({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous kitchen types" : "Next kitchen types"}
      className="grid size-12 place-items-center rounded-3xl border border-line bg-panel text-body text-ink transition-[background-color,opacity,transform] duration-200 hover:bg-soft active:scale-95 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-panel"
    >
      <span aria-hidden>{dir === "prev" ? "←" : "→"}</span>
    </button>
  );
}

export function KitchenTypes() {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * 314 * (el.clientWidth > 900 ? 2 : 1), behavior: "smooth" });
  };

  return (
    <section id="restaurants" aria-labelledby="kitchens-title" className="flex flex-col gap-8 overflow-hidden py-20 sm:py-24 lg:gap-10 lg:py-[120px]">
      <div className="container-page flex items-end justify-between gap-6">
        <Reveal>
          <SectionTitle id="kitchens-title">
            Made for every <br className="hidden sm:block" />
            kind of kitchen
          </SectionTitle>
        </Reveal>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <ArrowButton dir="prev" disabled={edges.start} onClick={() => scroll(-1)} />
          <ArrowButton dir="next" disabled={edges.end} onClick={() => scroll(1)} />
        </div>
      </div>

      <Reveal>
        <ul
          ref={track}
          onScroll={update}
          aria-label="Kitchen types"
          className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{
            paddingInline: "max(var(--gutter), calc((100% - 1200px) / 2))",
            scrollPaddingInline: "max(var(--gutter), calc((100% - 1200px) / 2))",
          }}
        >
          {kinds.filter((k) => !k.hidden).map((k) => (
            <li key={k.title} className="group flex w-[300px] shrink-0 snap-start flex-col gap-2.5">
              <div className="relative h-[375px] w-[300px] overflow-hidden rounded-[20px]">
                {k.scene}
                <span
                  aria-hidden
                  className="absolute left-[252px] top-[327px] grid size-[34px] place-items-center rounded-[17px] bg-panel text-body text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-90"
                >
                  +
                </span>
              </div>
              <h3 className="text-[18px] leading-[25px] font-medium tracking-[-0.02em] text-ink">{k.title}</h3>
              <p className="text-body-sm text-ink-2">{k.body}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
