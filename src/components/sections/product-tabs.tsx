"use client";

import { useEffect, useState, type ReactNode } from "react";

const tabs = [
  { title: "Kitchen screens", body: "Tickets arrive in order, with prep times and alerts for late dishes." },
  { title: "AI Snap menu", body: "Photograph your paper menu. Servd finds every dish, price and add-on. Check what it found, then save." },
  { title: "Sales and payouts", body: "See sales, VAT and every fee, with a VAT report ready to file. Payouts reach your account the next day." },
  { title: "Staff and roles", body: "Everyone sees only what they need, and refunds can need approval." },
  { title: "Menu schedules", body: "Switch from breakfast to lunch to dinner automatically." },
];

const CYCLE_MS = 5000;

const screen = "fade-in relative h-[272px] w-full max-w-[500px] overflow-hidden rounded-[18px] bg-[#1a2e73]";
const row = "flex items-center gap-3.5 rounded-[14px] bg-[#0e1c4f] px-4 py-[11px]";
const soft = "text-[14px] text-[#bfcbf0]";

function Orders() {
  const orders = [
    ["6", "2× Catfish pepper soup, 2× Zobo", "Table 6, paid just now"],
    ["9", "2× Party jollof, 1× Beef suya", "Table 9, paid 3 min ago"],
    ["C", "1× Puff-puff", "Counter, paid 5 min ago"],
  ];
  return (
    <div className={screen}>
      <div className="flex flex-col gap-2.5 px-[22px] pt-5">
        <span className={soft}>New orders</span>
        {orders.map(([tag, items, meta]) => (
          <div key={tag} className={row}>
            <span className="flex h-10 min-w-10 items-center justify-center rounded-[10px] bg-[#3b5cc4] text-[16px] font-medium">{tag}</span>
            <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <span className="truncate text-[15px] font-medium">{items}</span>
              <span className={`truncate ${soft}`}>{meta}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Snap() {
  const found = [
    ["Party jollof", "₦4,500"],
    ["Ofada & sauce", "₦5,200"],
    ["Pepper soup", "₦6,500"],
  ];
  return (
    <div className={screen}>
      <div className="absolute top-7 left-[5%] box-border flex min-h-[260px] w-[46%] -rotate-[4deg] flex-col gap-[11px] bg-[#f3eee2] px-[18px] py-[22px] font-serif text-[13.5px] leading-[1.35] text-[#2b2620]">
        <span className="text-[21px] italic">Rice &amp; Soups</span>
        <span>
          Party jollof
          <br />
          4,500
        </span>
        <span>
          Ofada &amp; sauce
          <br />
          5,200
        </span>
        <span>
          Catfish pepper soup
          <br />
          6,500
        </span>
      </div>
      <div className="absolute top-[46px] right-[4%] box-border flex w-[54%] max-w-[250px] flex-col gap-3 rounded-[14px] bg-white p-3.5 text-ink shadow-[0_16px_36px_rgba(0,0,0,0.35)] max-[430px]:w-[62%] max-[430px]:p-3">
        <span className="text-[15px] font-medium">3 dishes found</span>
        {found.map(([n, p]) => (
          <div key={n} className="flex justify-between gap-2 text-[14px] whitespace-nowrap text-[#5b5b60] tabular-nums max-[359px]:gap-1 max-[359px]:text-[13px]">
            <span>{n}</span>
            <span>{p}</span>
          </div>
        ))}
        <div className="flex min-h-10 items-center justify-center rounded-[9px] bg-brand text-[14px] font-medium text-white">Save to menu</div>
      </div>
    </div>
  );
}

function Sales() {
  const days = [
    ["Mon", 28],
    ["Tue", 33],
    ["Wed", 37],
    ["Thu", 42],
    ["Fri", 62],
    ["Sat", 78],
    ["Sun", 53],
  ] as const;
  return (
    <div className={screen}>
      <div className="absolute inset-0 flex flex-col gap-[18px] px-[26px] pt-6">
        <div className="flex justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className={soft}>Gross sales, last 7 days</span>
            <span className="text-[34px] font-medium tracking-[-0.035em] tabular-nums">₦5,240,250</span>
          </div>
          <div className="flex flex-col gap-1 text-right max-[359px]:hidden">
            <span className={soft}>1,418 orders</span>
            <span className={soft}>₦3,695 average bill</span>
          </div>
        </div>
        <div className="flex flex-1 items-end gap-2">
          {days.map(([d, h]) => (
            <div key={d} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <div className="w-full flex-none rounded-t" style={{ height: `${h}%`, background: d === "Sat" ? "#ff5a1f" : "#6f8be0" }} />
              <span className="pb-3 text-[13px] text-[#bfcbf0]">{d}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Staff() {
  const [refund, setRefund] = useState<"ask" | "yes" | "no">("ask");
  const people = [
    ["AO", "Adaeze", "Owner", "#3b5cc4"],
    ["TK", "Tunde", "Waiter", "#51619c"],
  ];
  return (
    <div className={screen}>
      <div className="flex flex-col gap-2 p-[22px] max-[359px]:p-3">
        {people.map(([initials, name, role, bg]) => (
          <div key={name} className="flex items-center gap-3 rounded-xl bg-[#0e1c4f] px-3.5 py-2.5">
            <span className="flex size-[34px] items-center justify-center rounded-full text-[13px] font-medium" style={{ background: bg }}>
              {initials}
            </span>
            <span className="flex-1 text-[15px] font-medium">{name}</span>
            <span className={soft}>{role}</span>
          </div>
        ))}
        <div className="mt-1 flex flex-col gap-3 rounded-[14px] bg-white px-4 py-3.5 text-ink">
          <div className="flex justify-between gap-2.5 text-[15px] font-medium" aria-live="polite">
            <span>{{ ask: "Tunde asks for a refund", yes: "Refund approved", no: "Refund declined" }[refund]}</span>
            <span>₦4,500</span>
          </div>
          {refund === "ask" && (
            <div className="flex gap-2">
              <button type="button" onClick={() => setRefund("yes")} className="min-h-11 flex-1 cursor-pointer rounded-[10px] bg-brand text-[14px] font-medium text-white">
                Approve
              </button>
              <button type="button" onClick={() => setRefund("no")} className="min-h-11 flex-1 cursor-pointer rounded-[10px] border border-[#d5d5cf] bg-white text-[14px] font-medium text-ink">
                Decline
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Schedules() {
  const menuRow = "flex min-h-12 items-center justify-between gap-3 rounded-xl bg-[#0e1c4f] px-4 max-[359px]:px-3";
  return (
    <div className={screen}>
      <div className="flex flex-col gap-2 px-[22px] py-5">
        <div className={`flex items-center justify-between pb-0.5 ${soft}`}>
          <span>Today’s menus</span>
          <span className="flex items-center gap-1.5 tabular-nums">
            <svg aria-hidden width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="#bfcbf0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="10" cy="10" r="7.5" />
              <path d="M10 6v4l2.5 2" />
            </svg>
            1:40 pm
          </span>
        </div>
        <div className={menuRow}>
          <span className="text-[15px] font-medium text-[#bfcbf0]">Breakfast</span>
          <span className="text-[13px] whitespace-nowrap text-[#bfcbf0] tabular-nums">7 to 11 am, ended</span>
        </div>
        <div className="flex flex-col gap-3 rounded-[14px] bg-white px-4 py-3.5 text-ink shadow-[0_14px_30px_rgba(0,0,0,0.28)]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[16px] font-medium">Lunch menu</span>
              <span className="text-[13px] text-ink-2 tabular-nums">12 to 4 pm</span>
            </div>
            <span className="rounded-full bg-accent px-[11px] py-[5px] text-[13px] font-medium whitespace-nowrap text-ink">Live now</span>
          </div>
          <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-brand-tint">
            <div className="h-full w-[42%] rounded-full bg-brand" />
          </div>
        </div>
        <div className={menuRow}>
          <span className="text-[15px] font-medium">Dinner</span>
          <span className="text-[13px] whitespace-nowrap text-[#bfcbf0] tabular-nums">Switches on at 5 pm</span>
        </div>
      </div>
    </div>
  );
}

const previews: ReactNode[] = [<Orders key="0" />, <Snap key="1" />, <Sales key="2" />, <Staff key="3" />, <Schedules key="4" />];

/**
 * One list of features on the left, a preview of the open one on the right. It moves to the next feature every 5 seconds,
 * stops for good once someone picks one, pauses while the pointer or focus is inside, and doesn't move with reduced motion.
 */
export function ProductTabs() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (picked || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % tabs.length), CYCLE_MS);
    return () => clearInterval(id);
  }, [picked, paused]);

  return (
    <div
      className="reveal mt-12 flex flex-wrap items-center gap-x-[72px] gap-y-10 max-[999px]:flex-col max-[999px]:flex-nowrap max-[999px]:items-stretch max-[999px]:gap-7"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
    >
      <div className="min-w-0 flex-[1_1_340px] border-t border-line max-[999px]:flex-none">
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <div key={t.title} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  id={`feature-${i}`}
                  aria-expanded={on}
                  aria-controls={`feature-${i}-text`}
                  onClick={() => {
                    setActive(i);
                    setPicked(true);
                  }}
                  className={`min-h-16 w-full cursor-pointer text-left text-[21px] font-medium tracking-[-0.02em] transition-colors duration-300 max-[699px]:min-h-[54px] max-[699px]:text-[19px] ${on ? "text-ink" : "text-ink-3"}`}
                >
                  {t.title}
                </button>
              </h3>
              <p
                id={`feature-${i}-text`}
                hidden={!on}
                className="box-content pr-5 pb-[22px] text-[16px] leading-normal text-pretty text-ink-2 max-[999px]:min-h-[3em] max-[359px]:min-h-[4.5em] [&:not([hidden])]:animate-[fade-down_0.35s_ease-out]"
              >
                {t.body}
              </p>
            </div>
          );
        })}
      </div>
      <div className="relative order-none flex min-h-[clamp(340px,36vw,480px)] min-w-0 flex-[1.5_1_460px] items-center justify-center overflow-hidden rounded-[28px] bg-brand p-[clamp(16px,3vw,44px)] text-white max-[999px]:order-first max-[999px]:min-h-0 max-[999px]:flex-none min-[700px]:max-[999px]:p-9 max-[699px]:rounded-3xl max-[699px]:p-3.5">
        <svg aria-hidden viewBox="0 0 190 240" fill="none" className="drift absolute -right-[90px] -bottom-[70px] w-[460px]">
          <path d="M0 132.6a77.2 82.1 0 0 1 154.4 0z" fill="#2c4a9f" />
          <path d="M35.6 157.9a77.2 82.1 0 0 0 154.4 0z" fill="#27449a" />
        </svg>
        <div key={active} className="relative flex w-full justify-center">
          {previews[active]}
        </div>
      </div>
    </div>
  );
}
