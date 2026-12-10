"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ease = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Card shell                                                          */
/* ------------------------------------------------------------------ */

function Card({
  title,
  body,
  bodyWidth,
  dark,
  href,
  children,
  className,
}: {
  title: string;
  body: string;
  bodyWidth: number;
  dark?: boolean;
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-[400px] flex-col gap-2.5 overflow-hidden rounded-[20px] p-7 max-sm:h-[440px]",
        dark ? "bg-brand-deep" : "bg-soft",
        className,
      )}
    >
      <h3 className={cn("text-h3 font-medium", dark ? "text-white" : "text-ink")}>{title}</h3>
      <p className={cn("max-w-full text-body-sm", dark ? "text-on-dark-muted" : "text-ink-2")} style={{ width: bodyWidth }}>
        {body}
      </p>
      {children}
      <a
        href={href}
        aria-label={`Learn more about ${title}`}
        className="absolute bottom-6 left-7 z-10 grid size-10 place-items-center rounded-[20px] bg-panel text-body text-ink transition-transform duration-500 ease-out-expo hover:scale-110 group-hover:rotate-45"
      >
        <span aria-hidden>↗</span>
      </a>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Art                                                                 */
/* ------------------------------------------------------------------ */

function TableTent() {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0, rotate: 3 }}
      whileInView={{ y: 0, opacity: 1, rotate: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1, ease }}
      className="absolute bottom-[60px] right-[31px] flex w-[150px] flex-col items-center gap-1 rounded-b-md rounded-t-[14px] bg-panel px-3.5 pb-3 pt-3.5 shadow-[0_30px_30px_-10px_rgba(13,23,54,0.35)]"
    >
      <img src="/illustrations/qr-code.svg" alt="" width={122} height={122} className="size-[122px]" />
      <span className="text-label font-medium whitespace-nowrap text-ink">Table 4</span>
      <span className="text-caption whitespace-nowrap text-muted">Scan to order and pay</span>
    </motion.div>
  );
}

type Ticket = {
  id: string;
  table: string;
  no: string;
  time: string;
  items: [string, string][];
  strip: string;
  status: { label: string; className: string };
  /** Wrapper box (rotated bounds) from Figma, relative to the art origin. */
  box: { x: number; y: number; w: number; h: number };
  rotate: number;
};

const tickets: Ticket[] = [
  {
    id: "t9",
    table: "T9",
    no: "#2048",
    time: "7:31 pm · 18 min",
    items: [["2", "Party jollof"], ["1", "Beef suya"]],
    strip: "#e5492f",
    status: { label: "Running late", className: "bg-[#fde3dd] text-[#b42d18]" },
    box: { x: 16, y: 0.1, w: 177.774, h: 161.687 },
    rotate: -3,
  },
  {
    id: "t4",
    table: "T4",
    no: "#2051",
    time: "7:44 pm · 6 min",
    items: [["1", "Catfish pepper soup"], ["1", "Puff-puff"]],
    strip: "#6b8ff2",
    status: { label: "Cooking", className: "bg-badge text-brand" },
    box: { x: 194.66, y: 9, w: 175.236, h: 158.84 },
    rotate: 2,
  },
  {
    id: "bar",
    table: "Bar",
    no: "#2052",
    time: "7:46 pm · 2 min",
    items: [["3", "Chilled zobo"]],
    strip: "#2f9e6b",
    status: { label: "Ready", className: "bg-positive-bg text-positive" },
    box: { x: 384, y: 6.03, w: 172.243, h: 132.947 },
    rotate: -1,
  },
];

function KitchenRail() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-ticket]", {
          yPercent: -60,
          rotation: 8,
          opacity: 0,
          duration: 1.1,
          ease: "elastic.out(1, 0.6)",
          stagger: 0.14,
          transformOrigin: "50% 0%",
          scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="absolute right-[-3px] top-[167px] h-[170px] w-[560px] origin-top-right max-sm:top-[190px] max-sm:scale-[0.6]"
    >
      <div className="absolute left-0 top-[3px] h-3.5 w-[560px] rounded-[7px] bg-gradient-to-b from-[#e8edf2] via-[#99a3b2] via-60% to-[#c9cfd9] shadow-[0_6px_10px_-4px_rgba(0,0,0,0.5)]" />
      {tickets.map((t) => (
        <div
          key={t.id}
          className="absolute flex items-center justify-center"
          style={{ left: t.box.x, top: t.box.y, width: t.box.w, height: t.box.h }}
        >
          <div data-ticket style={{ rotate: `${t.rotate}deg` }} className="flex-none">
            <div className="relative flex w-[170px] flex-col items-start gap-[5px] overflow-hidden bg-[#fffdf8] px-3 pb-[18px] pt-4 whitespace-nowrap text-ink shadow-[0_20px_30px_-10px_rgba(13,23,54,0.7)]">
              <span className="absolute inset-x-0 top-0 h-1" style={{ background: t.strip }} />
              <div className="flex w-full justify-between text-label font-medium">
                <span>{t.table}</span>
                <span>{t.no}</span>
              </div>
              <span className="text-caption text-muted">{t.time}</span>
              {t.items.map(([q, name]) => (
                <span key={name} className="flex items-start gap-1.5">
                  <span className="text-label font-medium">{q}</span>
                  <span className="text-caption">{name}</span>
                </span>
              ))}
              <span className="size-1" aria-hidden />
              <span className={cn("rounded-full px-2 py-0.5 text-caption", t.status.className)}>{t.status.label}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const paperLines = [
  { section: "RICE", rows: [["Party jollof", "4,500"], ["Ofada & sauce", "5,200"]] },
  { section: "SOUPS", rows: [["Catfish pepper soup", "6,500"], ["Goat meat", "5,800"]] },
];

const extracted = [
  { img: "/illustrations/dish-jollof-30.svg", name: "Party jollof", meta: "Rice · ₦4,500" },
  { img: "/illustrations/dish-jollof-30.svg", name: "Ofada & sauce", meta: "Rice · ₦5,200" },
  { img: "/illustrations/dish-soup-30.svg", name: "Catfish pepper soup", meta: "Soups · ₦6,500" },
];

function AiSnap() {
  return (
    <div className="absolute right-[7px] top-[156px] h-[200px] w-[448px] origin-top-right max-sm:top-[210px] max-sm:scale-[0.68]">
      {/* Paper menu, rotated −4° inside its Figma bounds */}
      <div className="absolute left-3 top-[0.05px] flex h-[179.547px] w-[211.092px] items-center justify-center">
        <div className="relative flex w-[200px] flex-none -rotate-4 flex-col gap-1.5 overflow-hidden rounded-[4px] bg-[#fbf7ee] px-3.5 py-4 text-[#3b3127] shadow-[0_24px_30px_-10px_rgba(13,23,54,0.4)]">
          {paperLines.map((s) => (
            <div key={s.section} className="contents">
              <span className="w-full text-center text-label font-medium tracking-[0.08em]">{s.section}</span>
              {s.rows.map(([n, p]) => (
                <span key={n} className="flex w-full justify-between border-b border-dashed border-[#d8cfbd] text-caption whitespace-nowrap">
                  <span>{n}</span>
                  <span>{p}</span>
                </span>
              ))}
            </div>
          ))}
          <motion.span
            aria-hidden
            className="absolute left-0 top-0 h-0.5 w-[200px] bg-brand-sky shadow-[0_0_12px_2px_rgba(107,143,242,0.55)]"
            initial={{ y: 70 }}
            animate={{ y: [70, 150, 14, 70] }}
            transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
          />
        </div>
      </div>
      <img src="/illustrations/viewfinder.svg" alt="" width={224} height={196} className="absolute left-0 top-1 h-[196px] w-[224px]" />

      <ul className="absolute left-[238px] top-3.5 flex w-[210px] flex-col gap-2">
        {extracted.map((d, i) => (
          <motion.li
            key={d.name}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.7, ease, delay: 0.3 + i * 0.25 }}
            className="flex items-center gap-2 rounded-xl border border-line bg-panel px-2.5 py-[9px]"
          >
            <img src={d.img} alt="" width={30} height={30} className="size-[30px] shrink-0" />
            <span className="flex flex-col whitespace-nowrap">
              <span className="text-label font-medium text-ink">{d.name}</span>
              <span className="text-caption text-muted">{d.meta}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function SalesChart() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }} className="absolute left-6 top-[150px] h-[170px] w-[338px] origin-top-left max-sm:scale-[0.84]">
      <motion.img
        src="/illustrations/sales-chart.svg"
        alt="Sales trending upward over the week"
        width={338}
        height={150}
        className="absolute left-0 top-5 h-[150px] w-[338px]"
        variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.6, ease } } }}
      />
      <motion.span
        variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: 1.3 } } }}
        className="absolute left-[226px] top-0 rounded-lg bg-ink px-2 py-1 text-caption whitespace-nowrap text-white"
      >
        Sat · ₦1.2m
      </motion.span>
    </motion.div>
  );
}

const staff = [
  { initials: "AO", name: "Adaeze", role: "Owner", color: "#1e3a8a", on: true },
  { initials: "TK", name: "Tunde", role: "Waiter", color: "#b8411a", on: true },
  { initials: "NE", name: "Ngozi", role: "Chef", color: "#2f9e6b", on: false },
];

function StaffList() {
  return (
    <ul className="absolute left-6 top-[140px] flex w-[338px] origin-top-left flex-col gap-2 max-sm:scale-[0.84]">
      {staff.map((s) => (
        <li key={s.name} className="flex items-center gap-2.5 rounded-xl border border-line bg-panel px-2.5 py-2">
          <span className="grid size-[26px] shrink-0 place-items-center rounded-[13px] text-caption text-white" style={{ background: s.color }}>
            {s.initials}
          </span>
          <span className="flex min-w-0 flex-1 flex-col whitespace-nowrap">
            <span className="text-label font-medium text-ink">{s.name}</span>
            <span className="text-caption text-muted">{s.role}</span>
          </span>
          <img
            src={s.on ? "/icons/toggle-on.svg" : "/icons/toggle-off.svg"}
            alt={s.on ? "Access on" : "Access off"}
            width={30}
            height={18}
            className="h-[18px] w-[30px] shrink-0"
          />
        </li>
      ))}
    </ul>
  );
}

/** Segment geometry as % of the 646px Figma timeline. */
const schedule = [
  {
    day: "Weekdays",
    segs: [
      { label: "Breakfast", left: 0.31, width: 19.38, bg: "#ccdbfc" },
      { label: "Lunch menu", left: 20.31, width: 32.38, bg: "#6b8ff2" },
      { label: "Dinner", left: 53.31, width: 46.38, bg: "#f5f7ff" },
    ],
  },
  {
    day: "Saturday",
    segs: [
      { label: "Lunch menu", left: 20.31, width: 32.38, bg: "#6b8ff2" },
      { label: "Dinner", left: 53.31, width: 46.38, bg: "#f5f7ff" },
    ],
  },
  {
    day: "Sunday",
    segs: [
      { label: "All day", left: 0.31, width: 52.38, bg: "#ccdbfc" },
      { label: "Late night", left: 53.31, width: 46.38, bg: "#f5f7ff" },
    ],
  },
];

function MenuSchedule() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }} className="absolute left-7 right-7 top-[190px] flex flex-col gap-3 max-sm:top-[220px] lg:right-[35px]">
      <div className="flex justify-between pl-[84px] text-caption whitespace-nowrap text-[#6f7aa0] max-sm:pl-[64px]">
        {["8am", "12pm", "4pm", "8pm", "11pm"].map((h, i) => (
          <span key={h} className={cn(i % 2 === 1 && "max-sm:invisible")}>
            {h}
          </span>
        ))}
      </div>
      {schedule.map((row, r) => (
        <div key={row.day} className="flex items-center gap-3">
          <span className="w-[72px] shrink-0 text-caption text-on-dark-muted max-sm:w-[52px]">{row.day}</span>
          <div className="relative h-[30px] min-w-0 flex-1 rounded-[9px] bg-white/[0.06]">
            {row.segs.map((s, i) => (
              <motion.span
                key={s.label}
                className="absolute top-[3px] flex h-6 items-center overflow-hidden rounded-[7px] px-2 text-caption whitespace-nowrap text-brand-deep"
                style={{ left: `${s.left}%`, width: `${s.width}%`, background: s.bg, originX: 0 }}
                variants={{ hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1, transition: { duration: 0.8, ease, delay: 0.15 + r * 0.12 + i * 0.1 } } }}
              >
                <span className="truncate">{s.label}</span>
              </motion.span>
            ))}
            <span className="absolute -top-1 left-[62%] h-[38px] w-0.5 bg-panel" aria-hidden />
          </div>
        </div>
      ))}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */

export function ProductGrid() {
  return (
    <section id="system" aria-labelledby="system-title" className="container-page flex flex-col gap-10 pb-20 sm:pb-24 lg:gap-12 lg:pb-[120px]">
      <Reveal>
        <SectionTitle id="system-title">
          One system for <br className="hidden sm:block" />
          every part of service
        </SectionTitle>
      </Reveal>

      <div className="flex flex-col gap-3.5">
        <Reveal className="grid grid-cols-1 gap-3.5 lg:grid-cols-[393fr_793fr]">
          <Card href="#features" title="QR table ordering" bodyWidth={330} body="Guests scan, order and pay from their seat. Counter orders flow into the same queue.">
            <TableTent />
          </Card>
          <Card dark href="#how-it-works" title="Kitchen screens" bodyWidth={360} body="Tickets arrive in the order they were placed, with prep time tracked and late alerts before guests notice.">
            <KitchenRail />
          </Card>
        </Reveal>

        <Reveal className="grid grid-cols-1 gap-3.5 lg:grid-cols-[793fr_393fr]">
          <Card href="#get-started" title="AI Snap menu" bodyWidth={360} body="Snap or upload photos of your paper menu. Servd pulls out every dish, price, category and add-on for you to check. Nothing goes live until you save.">
            <AiSnap />
          </Card>
          <Card href="#money" title="Sales and VAT" bodyWidth={330} body="Money in, taxes and payouts across your restaurant, with a VAT report ready to file.">
            <SalesChart />
          </Card>
        </Reveal>

        <Reveal className="grid grid-cols-1 gap-3.5 lg:grid-cols-[393fr_793fr]">
          <Card href="#security" title="Staff and roles" bodyWidth={330} body="Waiters take orders and see when food is ready. Owners manage billing and staff.">
            <StaffList />
          </Card>
          <Card dark href="#pricing" title="Menus and schedules" bodyWidth={360} body="Create categories once, reuse them across every menu, and switch to your lunch menu between 11am and 4pm automatically.">
            <MenuSchedule />
          </Card>
        </Reveal>
      </div>

      <p className="text-right text-caption text-muted">Names, figures and dishes shown are sample data.</p>
    </section>
  );
}
