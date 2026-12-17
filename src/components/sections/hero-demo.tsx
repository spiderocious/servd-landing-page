"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { naira } from "@/lib/plans";

const dishes = [
  { name: "Catfish pepper soup", price: 6500, img: "/illustrations/dish-soup.svg" },
  { name: "Puff-puff", price: 2000, img: "/illustrations/dish-puffpuff.svg" },
  { name: "Chilled zobo", price: 1500, img: "/illustrations/dish-zobo.svg" },
];
const START = [2, 0, 2];
/** VAT and service charge together, as on the design. */
const EXTRAS = 0.125;

const ticket = [
  { status: "Just paid", head: "#ff5a1f", fg: "#14171f", bar: "8%" },
  { status: "Cooking", head: "#dce5fb", fg: "#14171f", bar: "55%" },
  { status: "Ready to serve", head: "#1e3a8a", fg: "#ffffff", bar: "100%" },
];

function Stepper({ label, onClick, plus }: { label: string; onClick: () => void; plus?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="size-11 cursor-pointer p-[7px]">
      <span className="flex size-[30px] items-center justify-center rounded-full bg-brand-tint">
        <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" stroke="#1e3a8a" strokeWidth="1.6" strokeLinecap="round">
          <path d={plus ? "M1.5 6h9M6 1.5v9" : "M1.5 6h9"} />
        </svg>
      </span>
    </button>
  );
}

const ticketCard = "overflow-hidden rounded-[18px] bg-white text-ink shadow-[0_18px_50px_rgba(10,8,6,0.28)]";
const ticketHead = "flex items-baseline justify-between px-5 py-[13px] transition-[background-color,color] duration-500";
const ticketLine = "flex gap-3 text-[17px]";

/**
 * The hero's working demo: a guest orders on the phone, pays, and the ticket lands on the kitchen screen,
 * then moves from "Just paid" to "Cooking" to "Ready to serve".
 */
export function HeroDemo() {
  const [qty, setQty] = useState(START);
  const [paid, setPaid] = useState(false);
  const [stage, setStage] = useState(0);
  const [table9Ready, setTable9Ready] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = () => timers.current.forEach(clearTimeout);
  useEffect(() => clear, []);

  const subtotal = dishes.reduce((sum, d, i) => sum + d.price * qty[i], 0);
  const extras = Math.round(subtotal * EXTRAS);
  const total = naira(subtotal + extras);
  const empty = subtotal === 0;
  const basket = dishes.map((d, i) => ({ name: d.name, q: qty[i] })).filter((b) => b.q > 0);

  const change = (i: number, by: number) => setQty((q) => q.map((x, j) => (j === i ? Math.max(0, Math.min(9, x + by)) : x)));

  const pay = () => {
    if (empty) return;
    setPaid(true);
    setStage(0);
    clear();
    timers.current = [setTimeout(() => setStage(1), 2200), setTimeout(() => setStage(2), 6500)];
  };
  const reset = () => {
    clear();
    setPaid(false);
    setStage(0);
    setQty(START);
  };

  const t = ticket[stage];
  const basketLines = basket.map((b) => (
    <div key={b.name} className={ticketLine}>
      <span className="min-w-3.5 font-semibold">{b.q}</span>
      <span>{b.name}</span>
    </div>
  ));

  return (
    <div className="relative flex flex-wrap items-center justify-center gap-x-[clamp(32px,6vw,88px)] gap-y-9 px-4 pt-[clamp(40px,5vw,72px)] max-[699px]:flex-col max-[699px]:flex-nowrap max-[699px]:gap-5 max-[699px]:px-3 max-[699px]:pt-5 min-[700px]:max-[999px]:flex-nowrap min-[700px]:max-[999px]:gap-7 min-[700px]:max-[999px]:px-6">
      {/* Phone */}
      <div className="-mb-px box-border w-[min(318px,100%)] rounded-t-[44px] bg-[#0d1019] px-2.5 pt-2.5 shadow-[0_30px_80px_rgba(10,8,6,0.45)] min-[700px]:self-end min-[700px]:max-[999px]:flex-[0_0_310px] max-[359px]:px-[7px] max-[359px]:pt-[7px]">
        <div className="flex min-h-[456px] flex-col rounded-t-[35px] bg-white px-[18px] pt-[26px] pb-[22px] text-ink max-[699px]:min-h-[440px] max-[359px]:px-[13px] max-[359px]:pt-[22px] max-[359px]:pb-[18px]">
          <div className="flex items-baseline justify-between pb-4">
            <span className="text-[19px] font-semibold tracking-[-0.025em]">Peppersoup Villa</span>
            <span className="text-[14px] text-ink-2">Table 6</span>
          </div>

          {!paid ? (
            <div className="flex flex-1 flex-col">
              {dishes.map((d, i) => (
                <div key={d.name} className="flex items-center gap-3 border-t border-[#eceef4] py-[11px]">
                  <Image src={d.img} alt="" width={52} height={52} className="size-[52px] flex-none min-[700px]:max-[999px]:size-[42px] max-[359px]:size-10" />
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[15px] leading-[1.25] font-medium">{d.name}</span>
                    <span className="text-[14px] text-ink-2">{naira(d.price)}</span>
                  </div>
                  <div className="-mr-[7px] flex items-center">
                    <Stepper label={`Remove one ${d.name}`} onClick={() => change(i, -1)} />
                    <span className="min-w-3.5 text-center text-[15px] font-medium tabular-nums">{qty[i]}</span>
                    <Stepper label={`Add one ${d.name}`} onClick={() => change(i, 1)} plus />
                  </div>
                </div>
              ))}
              <div className="mt-auto flex flex-col gap-3">
                <div className="flex justify-between border-t border-[#eceef4] pt-3.5 text-[14px] text-ink-2 tabular-nums">
                  <span>VAT and service charge</span>
                  <span>{naira(extras)}</span>
                </div>
                <button
                  type="button"
                  onClick={pay}
                  disabled={empty}
                  className="min-h-[50px] cursor-pointer rounded-full bg-brand text-[16px] font-medium text-white tabular-nums disabled:cursor-default disabled:bg-[#eceff6] disabled:text-ink-2"
                >
                  {empty ? "Add a dish to order" : `Pay ${total}`}
                </button>
              </div>
            </div>
          ) : (
            <div className="fade-in flex flex-1 flex-col gap-[18px] border-t border-[#eceef4] pt-6">
              <div className="flex flex-col gap-1.5">
                <span className="text-[15px] text-ink-2">{stage === 2 ? "Your order is" : "Ready in about"}</span>
                <span className="text-[52px] leading-none font-medium tracking-[-0.05em]">{stage === 2 ? "Ready" : "15 min"}</span>
              </div>
              <div className="flex flex-col gap-[9px]">
                {basket.map((b) => (
                  <div key={b.name} className="flex gap-3 text-[15px]">
                    <span className="min-w-3.5 font-semibold">{b.q}</span>
                    <span>{b.name}</span>
                  </div>
                ))}
              </div>
              <span className="text-[15px] text-ink-2 tabular-nums">Paid {total}</span>
              <button type="button" onClick={reset} className="mt-auto min-h-[50px] cursor-pointer rounded-full border border-[#dcdfe8] bg-white text-[16px] font-medium text-ink">
                Order again
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Kitchen screen */}
      <div
        aria-live="polite"
        className="flex min-w-0 flex-[0_1_370px] flex-col gap-3.5 pb-12 min-[700px]:pb-9 min-[700px]:max-[999px]:max-w-[370px] min-[700px]:max-[999px]:flex-[1_1_0] max-[699px]:order-first max-[699px]:w-full max-[699px]:max-w-[420px] max-[699px]:flex-none max-[699px]:pb-0"
      >
        <span className="inline-flex items-center gap-[9px] self-start rounded-full bg-[rgb(20_14_10/0.72)] px-3.5 py-2 text-[15px] font-medium text-white">
          <span aria-hidden className="live-dot size-2 rounded-full bg-accent" />
          Your kitchen screen
        </span>

        {paid ? (
          <div className="land">
            <div className={ticketCard}>
              <div className={ticketHead} style={{ background: t.head, color: t.fg }}>
                <span className="text-[20px] font-semibold tracking-[-0.025em]">Table 6</span>
                <span className="text-[15px] font-medium">{t.status}</span>
              </div>
              <div className="flex flex-col gap-2.5 px-5 py-[17px]">
                {basketLines}
                <div aria-hidden className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-brand-tint">
                  <div className="h-full rounded-full bg-brand transition-[width] duration-[1200ms] ease-out" style={{ width: t.bar }} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-1.5 rounded-[18px] border border-dashed border-white/50 bg-[rgb(20_14_10/0.66)] px-5 py-[18px] text-white">
            <span className="text-[20px] font-semibold tracking-[-0.025em]">Table 6 is choosing</span>
            <span className="text-[15px] leading-normal text-[#ede6e0]">Tap Pay on the phone and watch the order land here.</span>
          </div>
        )}

        <div className={`${ticketCard} max-[699px]:hidden`}>
          <div
            className={ticketHead}
            style={{ background: table9Ready ? "#1e3a8a" : "#dce5fb", color: table9Ready ? "#ffffff" : "#14171f" }}
          >
            <span className="text-[20px] font-semibold tracking-[-0.025em]">Table 9</span>
            <span className="text-[15px] font-medium">{table9Ready ? "Ready" : "Cooking"}</span>
          </div>
          <div className="flex flex-col gap-2.5 px-5 py-[17px]">
            <div className={ticketLine}>
              <span className="min-w-3.5 font-semibold">2</span>
              <span>Party jollof</span>
            </div>
            <div className={ticketLine}>
              <span className="min-w-3.5 font-semibold">1</span>
              <span>Beef suya</span>
            </div>
            <button
              type="button"
              onClick={() => setTable9Ready((r) => !r)}
              className="lift-btn mt-1.5 min-h-11 cursor-pointer rounded-full border border-[#dcdfe8] bg-white text-[15px] font-medium text-ink"
            >
              {table9Ready ? "Back to cooking" : "Mark as ready"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
