"use client";

/* eslint-disable @next/next/no-img-element */
import { motion } from "motion/react";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/cn";

const ease = [0.16, 1, 0.3, 1] as const;

function CardHead({ eyebrow, title, tone, width }: { eyebrow: string; title: string; tone: string; width: string }) {
  return (
    <>
      <p className={cn("text-body-sm", tone)}>{eyebrow}</p>
      <h3 className={cn("text-h4 font-medium", tone)} style={{ maxWidth: width }}>
        {title}
      </h3>
      <div className="min-h-6 flex-1" aria-hidden />
    </>
  );
}

function Receipt() {
  const rows = [
    { l: "Party jollof", r: "₦5,000", ink: true },
    { l: "VAT 7.5%", r: "₦375" },
    { l: "Service charge 5%", r: "₦250" },
  ];
  return (
    <div className="flex h-[203.563px] w-full items-center justify-center">
      <motion.div
        initial={{ rotate: 4, y: 60, opacity: 0 }}
        whileInView={{ rotate: -2, y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.1, ease, delay: 0.15 }}
        className="torn-edge relative flex w-full flex-col gap-[7px] [--torn-r:6px] rounded-t-xl bg-panel px-[18px] pb-[22px] pt-[18px] whitespace-nowrap shadow-[0_30px_40px_-13px_rgba(13,23,54,0.3)]"
      >
        <div className="flex justify-between border-b border-dashed border-line pb-2 text-caption text-muted">
          <span>Peppersoup Villa · Table 4</span>
          <span>#2051</span>
        </div>
        {rows.map((r) => (
          <div key={r.l} className={cn("flex justify-between text-body-sm", r.ink ? "text-ink" : "text-muted")}>
            <span>{r.l}</span>
            <span>{r.r}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-dashed border-line pt-[9px] text-[16px] leading-[26px] font-medium tracking-[-0.03em] text-ink">
          <span>Total paid</span>
          <span>₦5,625</span>
        </div>
      </motion.div>
    </div>
  );
}

/** Label positions from Figma, as % of the 334×222 floor plan. */
const tableLabels = [
  { t: "T1", x: 8.87, y: 16.4, c: "text-on-dark-muted" },
  { t: "T2", x: 31.75, y: 16.4, c: "text-white" },
  { t: "T3", x: 55.24, y: 16.4, c: "text-brand-deep" },
  { t: "T4", x: 79.24, y: 16.4, c: "text-brand-deep" },
  { t: "T5", x: 13.09, y: 62.4, c: "text-on-dark-muted" },
  { t: "T6", x: 40.57, y: 62.4, c: "text-white" },
  { t: "Bar", x: 75.01, y: 62.4, c: "text-on-dark-muted" },
];

function FloorPlan() {
  return (
    <>
      <div className="relative aspect-[334/222] w-full max-w-[334px]">
        <img src="/illustrations/floor-plan-tables.svg" alt="Floor plan showing six tables and a bar, coloured by status" width={334} height={222} className="absolute inset-0 size-full" />
        {/* Tables that are ordering pulse: T2 (square) and T6 (round) */}
        <span aria-hidden className="absolute left-[27.4%] top-[10%] h-[20%] w-[13.3%] animate-pulse-ring rounded-[25%] border border-brand-sky opacity-0" />
        <span aria-hidden className="absolute left-[36.04%] top-[56%] h-[20%] w-[13.3%] animate-pulse-ring rounded-full border border-brand-sky opacity-0 [animation-delay:1.2s]" />
        {tableLabels.map((l) => (
          <span key={l.t} className={cn("absolute text-caption whitespace-nowrap", l.c)} style={{ left: `${l.x}%`, top: `${l.y}%` }}>
            {l.t}
          </span>
        ))}
        <motion.span
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 22, delay: 0.6 }}
          className="absolute rounded-full bg-panel px-2.5 py-[3px] text-caption whitespace-nowrap text-ink"
          style={{ left: "59.88%", top: "85.59%" }}
        >
          T5 paused
        </motion.span>
      </div>
      <ul className="flex gap-3.5">
        {[
          { k: "Ordering", c: "bg-brand-sky" },
          { k: "Eating", c: "bg-white" },
          { k: "Paused", c: "bg-white/12 outline-1 outline-dashed outline-white/40" },
        ].map((i) => (
          <li key={i.k} className="flex items-center gap-1.5">
            <span className={cn("size-2.5 rounded-[3px]", i.c)} />
            <span className="text-caption text-on-dark-muted">{i.k}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Waterfall bars: [left %, right %] insets from Figma. */
const waterfall = [
  { label: "Gross sales", inset: [0, 0], color: "#1e3a8a" },
  { label: "Processing", inset: [91, 0], color: "#f2b6a9" },
  { label: "VAT held", inset: [84, 9], color: "#f6d38a" },
  { label: "Payout", inset: [0, 16], color: "#6b8ff2" },
];

function Waterfall() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }} className="flex w-full flex-col gap-[9px] rounded-2xl bg-white/80 p-4 shadow-[0_30px_50px_-17px_rgba(13,23,54,0.35)]">
      {waterfall.map((row, i) => (
        <div key={row.label} className="flex items-center gap-2.5">
          <span className="w-[90px] shrink-0 text-caption text-ink-2">{row.label}</span>
          <div className="relative h-[22px] min-w-0 flex-1">
            <motion.span
              className="absolute inset-y-0 rounded-md"
              style={{ left: `${row.inset[0]}%`, right: `${row.inset[1]}%`, background: row.color, originX: i === 1 || i === 2 ? 1 : 0 }}
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease, delay: 0.3 + i * 0.18 } } }}
            />
          </div>
        </div>
      ))}
      <div className="flex justify-between border-t border-line pt-2.5 text-label font-medium whitespace-nowrap text-ink">
        <span>Payout · Mon 7 Dec</span>
        <span>Sample</span>
      </div>
    </motion.div>
  );
}

export function MoneyBento() {
  return (
    <section id="money" aria-labelledby="money-title" className="container-page flex flex-col items-center gap-10 py-20 sm:py-24 lg:gap-12 lg:py-[120px]">
      <Reveal>
        <SectionTitle id="money-title" className="text-center">
          Built around how money <br className="hidden sm:block" />
          really moves in a restaurant
        </SectionTitle>
      </Reveal>

      <Reveal stagger={0.1} className="grid w-full grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        <RevealItem className="flex h-[460px] flex-col gap-2.5 overflow-hidden rounded-[20px] bg-soft p-7">
          <CardHead eyebrow="Every bill, explained" title="Guests see the final price, and why" tone="text-ink" width="240px" />
          <Receipt />
        </RevealItem>

        <RevealItem className="flex h-[460px] flex-col gap-2.5 overflow-hidden rounded-[20px] bg-brand-deep p-7">
          <CardHead eyebrow="One QR per table" title="See every table at a glance" tone="text-white" width="240px" />
          <FloorPlan />
        </RevealItem>

        <RevealItem
          className="flex h-[460px] flex-col gap-2.5 overflow-hidden rounded-[20px] p-7 md:col-span-2 lg:col-span-1"
          style={{ backgroundImage: "linear-gradient(124.19deg, #f5f7ff 12.59%, #ccdbfc 39.26%, #6b8ff2 66.67%)" }}
        >
          <CardHead eyebrow="Next-day payouts" title="Sunday's sales, in your account Monday" tone="text-brand-deep" width="260px" />
          <Waterfall />
        </RevealItem>
      </Reveal>
    </section>
  );
}
