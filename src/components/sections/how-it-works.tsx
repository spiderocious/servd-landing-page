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

function StepPhone({ children, screenClassName, screenStyle }: { children: ReactNode; screenClassName?: string; screenStyle?: React.CSSProperties }) {
  return (
    <div
      className="relative flex h-[556px] w-[270px] shrink-0 flex-col overflow-hidden rounded-[44px] border-[1.5px] border-[#3a4669] p-[9px] shadow-[0_50px_80px_-27px_rgba(13,23,54,0.45)]"
      style={{ backgroundImage: "linear-gradient(115.9deg, #26334f 0%, #0a1229 71.43%)" }}
    >
      <div className={cn("relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[36px]", screenClassName)} style={screenStyle}>
        {children}
      </div>
      <span className="absolute left-[95.5px] top-[15.5px] h-[22px] w-[76px] rounded-[11px] bg-[#05070f]" aria-hidden />
    </div>
  );
}

function Cta({ children }: { children: ReactNode }) {
  return (
    <div className="p-3.5">
      <div className="flex justify-center rounded-2xl bg-brand p-[13px] text-label font-medium whitespace-nowrap text-white">{children}</div>
    </div>
  );
}

function ScreenScan() {
  return (
    <StepPhone
      screenClassName="items-center px-3.5 pb-3.5 pt-[90px]"
      screenStyle={{ backgroundImage: "radial-gradient(50% 62.5% at 50% 50%, #3b404f 0%, #222632 50%, #161a23 75%, #0a0d14 100%)" }}
    >
      <div className="flex h-[184.856px] w-[149.256px] shrink-0 items-center justify-center">
        <motion.div
          initial={{ rotate: -4, scale: 0.92 }}
          whileInView={{ rotate: 6, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
          className="flex w-[132px] flex-none flex-col items-center gap-1 rounded-xl bg-panel px-3 pb-2.5 pt-3"
        >
          <img src="/illustrations/qr-code-108.svg" alt="" width={108} height={108} className="size-[108px]" />
          <span className="text-label font-medium whitespace-nowrap text-ink">Table 4</span>
          <span className="text-caption whitespace-nowrap text-muted">Scan to order and pay</span>
        </motion.div>
      </div>
      <div className="absolute left-[31px] top-[74px] h-[230px] w-[190px] overflow-hidden">
        <motion.img
          src="/illustrations/viewfinder-phone.svg"
          alt=""
          width={188.5}
          height={228.5}
          className="absolute left-[0.75px] top-[0.75px] h-[228.5px] w-[188.5px] max-w-none"
          animate={{ scale: [1, 0.97, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div className="min-h-0 flex-1" />
      <div className="flex w-full items-center gap-2.5 rounded-2xl bg-panel p-3">
        <span className="grid size-7 shrink-0 place-items-center rounded-[14px] bg-brand text-caption text-white">PV</span>
        <span className="flex min-w-0 flex-1 flex-col overflow-hidden whitespace-nowrap">
          <span className="text-label font-medium text-ink">Table 4</span>
          <span className="text-caption text-muted">Peppersoup Villa</span>
        </span>
        <span className="shrink-0 rounded-full bg-brand px-2.5 py-1.5 text-caption whitespace-nowrap text-white">Open menu</span>
      </div>
    </StepPhone>
  );
}

function Option({ label, price, state }: { label: string; price: string; state: "off" | "on" | "check" }) {
  const active = state !== "off";
  return (
    <div
      className={cn(
        "flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-caption text-ink",
        active ? "border-[1.5px] border-brand bg-[#f5f7ff]" : "border border-line",
      )}
    >
      {state === "check" ? (
        <span className="size-3.5 shrink-0 rounded-[4px] border-[1.5px] border-brand bg-brand" />
      ) : (
        <img src={state === "on" ? "/icons/radio-on.svg" : "/icons/radio-off.svg"} alt="" width={14} height={14} className="size-3.5 shrink-0" />
      )}
      <span className="min-w-0 flex-1">{label}</span>
      <span className="whitespace-nowrap">{price}</span>
    </div>
  );
}

function ScreenPick() {
  return (
    <StepPhone screenClassName="bg-panel">
      <div
        className="flex h-[190px] w-full shrink-0 items-center justify-center pb-2.5 pt-10"
        style={{ backgroundImage: "linear-gradient(117.66deg, #fcf2e8 0%, #f5d1b5 71.43%)" }}
      >
        <motion.img
          src="/illustrations/dish-jollof-150.svg"
          alt=""
          width={150}
          height={150}
          className="size-[150px]"
          initial={{ rotate: -40, scale: 0.85 }}
          whileInView={{ rotate: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
        />
      </div>
      <div className="flex w-full flex-col gap-2 px-3.5 pt-3.5">
        <span className="text-h3 font-medium whitespace-nowrap text-ink">Party jollof</span>
        <span className="text-caption whitespace-nowrap text-muted">Smoky, slow-cooked, with fried plantain</span>
        <Option label="Regular" price="₦4,500" state="off" />
        <Option label="Large" price="₦6,000" state="on" />
        <Option label="Extra plantain" price="+₦1,200" state="check" />
      </div>
      <div className="min-h-0 flex-1" />
      <Cta>Add to order · ₦7,200</Cta>
    </StepPhone>
  );
}

const summary = [
  { l: "Party jollof, large", r: "₦6,000", ink: true },
  { l: "Extra plantain", r: "₦1,200", ink: true },
  { l: "VAT 7.5%", r: "₦540" },
  { l: "Service 5%", r: "₦360" },
];

function ScreenPay() {
  return (
    <StepPhone screenClassName="bg-panel pt-[50px]">
      <div className="flex w-full flex-col gap-3 px-3.5 whitespace-nowrap">
        <span className="text-h3 font-medium text-ink">Your order</span>
        <motion.div
          initial={{ rotateY: -25, y: 10, opacity: 0.4 }}
          whileInView={{ rotateY: 0, y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
          style={{ transformPerspective: 800, backgroundImage: "linear-gradient(153.12deg, #1f3b8a 0%, #6b8ff2 71.43%)" }}
          className="flex h-28 w-full flex-col justify-between overflow-hidden rounded-2xl p-3.5 text-white shadow-[0_16px_24px_-8px_rgba(13,23,54,0.5)]"
        >
          <span className="text-caption">Saved card</span>
          <span className="text-stat font-medium">•••• 4242</span>
          <span className="flex justify-between text-caption">
            <span>ADAEZE O.</span>
            <span>08/28</span>
          </span>
        </motion.div>
        <div className="flex flex-col gap-2">
          {summary.map((s) => (
            <div key={s.l} className={cn("flex justify-between text-caption", s.ink ? "text-ink" : "text-muted")}>
              <span>{s.l}</span>
              <span>{s.r}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-line pt-2 text-label font-medium text-ink">
            <span>Total</span>
            <span>₦8,100</span>
          </div>
        </div>
      </div>
      <div className="min-h-0 flex-1" />
      <Cta>Pay ₦8,100</Cta>
    </StepPhone>
  );
}

function ScreenSent() {
  return (
    <StepPhone screenClassName="items-center gap-2.5 bg-panel pt-20">
      <motion.span
        initial={{ scale: 0.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 }}
        className="grid size-[72px] shrink-0 place-items-center rounded-[36px] bg-positive-bg"
      >
        <img src="/icons/check-large.svg" alt="" width={34} height={34} className="size-[34px]" />
      </motion.span>
      <span className="text-h3 font-medium whitespace-nowrap text-ink">Sent to the kitchen</span>
      <span className="text-caption whitespace-nowrap text-muted">We&apos;ll bring it to Table 4</span>
      <div className="w-full px-[22px] pt-4">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.45 }}
          className="relative flex w-full flex-col items-start gap-[5px] overflow-hidden border border-line bg-[#fffdf8] px-3 py-4 text-ink shadow-[0_20px_30px_-10px_rgba(13,23,54,0.3)]"
        >
          <span className="absolute -left-px -top-px right-0 h-1 bg-brand-sky" />
          <span className="flex w-full justify-between text-label font-medium whitespace-nowrap">
            <span>T4</span>
            <span>#2053</span>
          </span>
          <span className="text-caption whitespace-nowrap text-muted">7:51 pm · just now</span>
          <span className="text-caption whitespace-pre">{"1  Party jollof, large"}</span>
          <span className="text-caption whitespace-pre">{"1  Extra plantain"}</span>
          <span className="rounded-full bg-badge px-2 py-0.5 text-caption whitespace-nowrap text-brand">Cooking · about 15 min</span>
        </motion.div>
      </div>
    </StepPhone>
  );
}

const steps = [
  { n: 1, title: "Scan the table", body: "Each table has its own code, so every order already knows where to go.", screen: <ScreenScan /> },
  { n: 2, title: "Pick dishes and extras", body: "Sizes, add-ons and sold-out items are always up to date.", screen: <ScreenPick /> },
  { n: 3, title: "Pay from the seat", body: "Card or transfer, with VAT and service charge on the receipt.", screen: <ScreenPay /> },
  { n: 4, title: "The kitchen gets the ticket", body: "It lands on the kitchen screen instantly, and the waiter sees it when it is ready.", screen: <ScreenSent /> },
];

export function HowItWorks() {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1280px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-step]", {
          y: (i: number) => 60 + i * 40,
          opacity: 0,
          ease: "power3.out",
          duration: 1.2,
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-soft py-20 sm:py-24 lg:py-[120px]">
      <div className="container-page flex flex-col gap-10 lg:gap-14">
        <Reveal>
          <SectionTitle id="how-title">
            From scan to kitchen <br className="hidden sm:block" />
            in four taps
          </SectionTitle>
        </Reveal>

        <ol
          ref={root}
          className={cn(
            "-mx-[var(--gutter)] flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--gutter)] pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-y-14 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-4 xl:gap-6",
          )}
        >
          {steps.map((s) => (
            <li key={s.n} data-step className="flex w-[270px] shrink-0 snap-start flex-col gap-5 md:w-auto md:min-w-0 md:items-center xl:items-start">
              {s.screen}
              <div className="flex w-full max-w-[270px] flex-col gap-1.5 xl:max-w-none">
                <span className="text-label font-medium text-brand">Step {s.n}</span>
                <h3 className="text-h3 font-medium text-ink">{s.title}</h3>
                <p className="text-body-sm text-ink-2">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
