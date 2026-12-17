"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { addDays, firstBookable, fromIso, isBookable, lastBookable, longDate } from "@/lib/demo-request";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const monthOf = (iso: string) => iso.slice(0, 7);
const shiftMonth = (month: string, by: number) => {
  const d = fromIso(`${month}-01`);
  d.setUTCMonth(d.getUTCMonth() + by);
  return d.toISOString().slice(0, 7);
};

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={back ? "M11 4L6 9l5 5" : "M7 4l5 5-5 5"} />
    </svg>
  );
}

const navButton = "flex size-11 cursor-pointer items-center justify-center rounded-full text-ink disabled:cursor-default disabled:text-[#a9b1c8]";

/** Month view. Only bookable weekdays can be picked; the arrow keys move between them. */
export function Calendar({ today, value, onChange, labelledBy }: { today: string; value: string; onChange: (iso: string) => void; labelledBy: string }) {
  const grid = useRef<HTMLDivElement>(null);
  const first = firstBookable(today);
  const last = lastBookable(today);
  const [month, setMonth] = useState(monthOf(value || first));

  const start = fromIso(`${month}-01`);
  const count = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate();
  const days = Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
  const canGoBack = month > monthOf(first);
  const canGoOn = month < monthOf(last);
  const tabStop = monthOf(value) === month ? value : days.find((d) => isBookable(d, today));

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    const from = (e.target as HTMLElement).dataset.day;
    if (!step || !from) return;
    e.preventDefault();
    let to = addDays(from, step);
    // Skip weekends and closed days, but don't run past the bookable range.
    for (let tries = 0; !isBookable(to, today) && to > today && to <= last && tries < 14; tries++) to = addDays(to, Math.sign(step));
    if (!isBookable(to, today)) return;
    setMonth(monthOf(to));
    onChange(to);
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-day="${to}"]`)?.focus());
  };

  return (
    <div role="group" aria-labelledby={labelledBy}>
      <div className="flex items-center justify-between pb-1.5">
        <button type="button" aria-label="Previous month" disabled={!canGoBack} onClick={() => setMonth(shiftMonth(month, -1))} className={navButton}>
          <Chevron back />
        </button>
        <span aria-live="polite" className="text-[18px] font-medium tracking-[-0.02em]">
          {start.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}
        </span>
        <button type="button" aria-label="Next month" disabled={!canGoOn} onClick={() => setMonth(shiftMonth(month, 1))} className={navButton}>
          <Chevron />
        </button>
      </div>
      <div aria-hidden className="grid grid-cols-7 pt-1 pb-1.5 text-center text-[14px] text-[#565d73]">
        {weekdays.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div ref={grid} onKeyDown={onKeyDown} className="grid min-h-[300px] auto-rows-[50px] grid-cols-7 items-center max-[760px]:min-h-[264px] max-[760px]:auto-rows-[44px]">
        {days.map((iso, i) => {
          const open = isBookable(iso, today);
          const on = iso === value;
          return (
            <button
              key={iso}
              type="button"
              data-day={iso}
              disabled={!open}
              aria-pressed={on}
              aria-label={longDate(iso)}
              tabIndex={iso === tabStop ? 0 : -1}
              onClick={() => onChange(iso)}
              style={i === 0 ? { gridColumnStart: ((fromIso(iso).getUTCDay() + 6) % 7) + 1 } : undefined}
              className={`relative h-11 cursor-pointer text-[17px] tabular-nums disabled:cursor-default ${open ? "font-medium text-ink" : "font-normal text-[#8a91a5]"}`}
            >
              {Number(iso.slice(8))}
              {on && (
                <svg
                  aria-hidden
                  className="day-ring pointer-events-none absolute top-1/2 left-1/2 -mt-[23px] -ml-[23px]"
                  width="46"
                  height="46"
                  viewBox="0 0 46 46"
                  fill="none"
                  stroke="#ff5a1f"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path pathLength={100} d="M15 7.5C23 2.5 36 5 40 15.5c4 11-3 23.5-14.5 25C13.5 42 4.5 34 5 22.5 5.5 12 15 4.5 26 5.2c4 .3 7.5 1.6 10 4" />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
