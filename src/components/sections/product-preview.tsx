"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const nav = ["Home", "Orders", "Tables", "Menus", "Kitchen", "Sales", "Staff", "Settings"];

const kpis = [
  { label: "Gross sales", value: "₦5,240,250" },
  { label: "Orders", value: "1,418" },
  { label: "Avg. ticket", value: "₦3,695" },
  { label: "Next payout", value: "Mon 7 Dec" },
];

/** Bar heights in px from Figma (chart inner height 130). */
const bars = [54.6, 71.5, 62.4, 81.9, 92.3, 124.8, 104];
const peak = 5;

const tickets = [
  { label: "Table 4 · Catfish pepper soup", status: "Cooking", tone: "brand" },
  { label: "Table 9 · Jollof, suya", status: "Ready", tone: "positive" },
  { label: "Table 2 · Zobo × 3", status: "New", tone: "brand" },
  { label: "Counter · Puff-puff", status: "Paid", tone: "positive" },
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

export function StatusTag({ tone, children, className }: { tone: "brand" | "positive"; children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 rounded-full px-[7px] py-px text-caption whitespace-nowrap",
        tone === "brand" ? "bg-badge text-brand" : "bg-positive-bg text-positive",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ProductPreview() {
  const stage = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          board.current,
          { rotateX: 18, scale: 0.9, y: 40, transformPerspective: 1600, transformOrigin: "50% 0%" },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: stage.current, start: "top 95%", end: "top 25%", scrub: 0.6 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: stage },
  );

  return (
    <section id="product" aria-label="Servd dashboard preview" className="container-page">
      <div
        ref={stage}
        className="relative flex flex-col items-center overflow-hidden rounded-[20px] border border-[#ccdbfc] px-3 py-8 sm:px-6 sm:py-12 lg:rounded-[28px] lg:py-16"
        style={{ backgroundImage: "linear-gradient(151.36deg, #f5f7ff 12.59%, #ccdbfc 39.26%, #6b8ff2 66.67%)" }}
      >
        <div
          ref={board}
          className="flex w-full max-w-[980px] overflow-hidden rounded-2xl bg-panel text-left shadow-[0_40px_80px_-27px_rgba(13,23,54,0.35)] will-change-transform"
        >
          {/* Sidebar */}
          <aside className="hidden w-[180px] shrink-0 flex-col gap-1 border-r border-line bg-chrome px-3.5 py-[18px] md:flex">
            <Image src="/brand/servd-symbol.svg" alt="Servd" width={19} height={24} className="mx-1.5 h-[19.2px] w-auto self-start" />
            <div className="size-2.5" />
            {nav.map((label, i) => (
              <div
                key={label}
                className={cn(
                  "rounded-lg px-2.5 py-2",
                  i === 0 ? "bg-[#ececea] text-label font-medium text-ink" : "text-body-sm text-ink-2",
                )}
              >
                {label}
              </div>
            ))}
          </aside>

          {/* Main */}
          <div className="flex min-w-0 flex-1 flex-col gap-4 px-4 py-4 sm:px-6 sm:py-[22px]">
            <div className="flex items-end gap-3">
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="text-caption text-muted">Peppersoup Villa · Lekki</p>
                <p className="truncate text-[22px] leading-[28px] font-medium tracking-[-0.025em] text-ink sm:text-h4">
                  Good evening, Adaeze
                </p>
              </div>
              <p className="shrink-0 text-caption text-muted">Last 7 days</p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {kpis.map((k) => (
                <div key={k.label} className="flex min-w-0 flex-col gap-0.5 rounded-xl border border-line bg-panel p-3">
                  <p className="text-caption text-muted">{k.label}</p>
                  <p className="truncate text-[18px] leading-6 font-medium tracking-[-0.03em] text-ink sm:text-stat">{k.value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }} className="flex h-[160px] min-w-0 flex-1 items-end gap-1.5 rounded-xl border border-line bg-panel p-3.5" role="img" aria-label="Sales by day, last 7 days">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    className={cn("min-w-0 flex-1 origin-bottom rounded-t-[5px] rounded-b-[2px]", i === peak ? "bg-brand" : "bg-badge")}
                    style={{ height: h }}
                    variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.9, ease, delay: 0.25 + i * 0.06 } } }}
                  />
                ))}
              </motion.div>

              <ul className="flex w-full shrink-0 flex-col gap-1.5 rounded-xl border border-line bg-panel p-2.5 sm:w-[260px] lg:w-[300px]">
                {tickets.map((t, i) => (
                  <motion.li
                    key={t.label}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease, delay: 0.5 + i * 0.08 }}
                    className="flex items-center gap-2 rounded-lg bg-chrome px-2 py-[7px]"
                  >
                    <span className="min-w-0 flex-1 truncate text-caption text-ink">{t.label}</span>
                    <StatusTag tone={t.tone}>{t.status}</StatusTag>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <span className="absolute bottom-[13px] right-[15px] rounded-full bg-white/70 px-2.5 py-[3px] text-caption text-brand">
          Sample data
        </span>
      </div>
    </section>
  );
}
