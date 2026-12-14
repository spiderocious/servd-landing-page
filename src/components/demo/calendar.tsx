"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { addDays, BOOKING_WINDOW_DAYS, fromIso, isBookable, longDate } from "@/lib/demo-request";

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const monthOf = (iso: string) => iso.slice(0, 7);
const shiftMonth = (month: string, by: number) => {
  const d = fromIso(`${month}-01`);
  d.setUTCMonth(d.getUTCMonth() + by);
  return d.toISOString().slice(0, 7);
};

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
      <path d={back ? "M7.5 2.5 4 6l3.5 3.5" : "M4.5 2.5 8 6 4.5 9.5"} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const navButton =
  "grid size-9 place-items-center rounded-full border border-line bg-panel text-ink transition-colors hover:not-disabled:bg-soft disabled:opacity-35";

export function Calendar({
  today,
  value,
  onChange,
  labelledBy,
  errorId,
}: {
  today: string;
  value: string;
  onChange: (iso: string) => void;
  labelledBy: string;
  errorId?: string;
}) {
  const grid = useRef<HTMLDivElement>(null);
  let firstOpen = addDays(today, 1);
  if (!isBookable(firstOpen, today)) firstOpen = addDays(firstOpen, 1);

  const [month, setMonth] = useState(monthOf(value || firstOpen));
  const first = fromIso(`${month}-01`);
  const blanks = (first.getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const days = Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
  const canGoBack = month > monthOf(today);
  const canGoOn = month < monthOf(addDays(today, BOOKING_WINDOW_DAYS));

  // One day is reachable with Tab, and the arrow keys move between days.
  const tabStop = monthOf(value) === month ? value : days.find((d) => isBookable(d, today));

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    const from = (e.target as HTMLElement).dataset.day;
    if (!step || !from) return;
    e.preventDefault();
    let to = addDays(from, step);
    if (fromIso(to).getUTCDay() === 0) to = addDays(to, Math.sign(step));
    if (!isBookable(to, today)) return;
    setMonth(monthOf(to));
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-day="${to}"]`)?.focus());
  };

  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      aria-describedby={errorId}
      className={cn("rounded-2xl border p-3 transition-colors", errorId ? "border-[#d0442b]" : "border-line")}
    >
      <div className="mb-2 flex items-center justify-between">
        <button type="button" aria-label="Previous month" disabled={!canGoBack} onClick={() => setMonth(shiftMonth(month, -1))} className={navButton}>
          <Chevron back />
        </button>
        <span aria-live="polite" className="text-[15px] leading-[1.55] font-medium tracking-[-0.16px] text-ink">
          {first.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}
        </span>
        <button type="button" aria-label="Next month" disabled={!canGoOn} onClick={() => setMonth(shiftMonth(month, 1))} className={navButton}>
          <Chevron />
        </button>
      </div>
      <div ref={grid} onKeyDown={onKeyDown} className="grid grid-cols-7 gap-1 text-center">
        {weekdays.map((d) => (
          <span key={d} aria-hidden className="py-1 text-[12px] leading-[1.55] tracking-[-0.16px] text-muted">
            {d}
          </span>
        ))}
        {Array.from({ length: blanks }, (_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {days.map((iso) => {
          const selected = iso === value;
          return (
            <button
              key={iso}
              type="button"
              data-day={iso}
              disabled={!isBookable(iso, today)}
              aria-pressed={selected}
              aria-label={longDate(iso)}
              tabIndex={iso === tabStop ? 0 : -1}
              onClick={() => onChange(iso)}
              className={cn(
                "h-10 rounded-xl text-[14px] text-ink transition-colors duration-200 hover:not-disabled:bg-soft disabled:text-muted disabled:opacity-45",
                iso === today && "shadow-[inset_0_0_0_1px_var(--color-line)]",
                selected && "bg-brand font-medium text-white hover:not-disabled:bg-brand",
              )}
            >
              {Number(iso.slice(8))}
            </button>
          );
        })}
      </div>
    </div>
  );
}
