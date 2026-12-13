"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { FeatureIcon, type FeatureIconName } from "@/components/ui/feature-icon";
import { Icon, type IconName } from "@/components/ui/icons";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const dishes = [
  { img: "dish-jollof", name: "Party jollof", note: "With fried plantain", price: "₦4,500" },
  { img: "dish-suya", name: "Beef suya", note: "Yaji, onions, tomato", price: "₦3,800" },
  { img: "dish-puffpuff", name: "Puff-puff", note: "Six pieces, sugar dusted", price: "₦2,000" },
  { img: "dish-zobo", name: "Chilled zobo", note: "Sold out tonight", price: "₦1,500", soldOut: true },
];

const chips = ["All", "Rice", "Soups", "Grills", "Drinks"];

const cards: { icon: FeatureIconName; title: string; body: string }[] = [
  { icon: "qr", title: "QR table ordering", body: "Guests order and pay from their seat, and you can pause any table in a tap." },
  { icon: "kitchen", title: "Kitchen screens", body: "Tickets in the right order, with prep times and late alerts." },
  { icon: "camera", title: "AI Snap menu", body: "Turn photos of your paper menu into a live digital one." },
  { icon: "naira", title: "Payouts and VAT", body: "See how gross sales become your payout, fee by fee." },
];

function FloatingCard({
  icon,
  iconClass,
  title,
  sub,
  className,
  shadow,
}: {
  icon: IconName;
  iconClass: string;
  title: string;
  sub: string;
  className?: string;
  shadow: string;
}) {
  return (
    <div className={cn("absolute z-10 flex items-center gap-2.5 rounded-[14px] bg-panel px-3 py-2.5", className)} style={{ boxShadow: shadow }}>
      <span className={cn("grid size-[30px] shrink-0 place-items-center rounded-[10px] text-label font-medium", iconClass)}><Icon name={icon} /></span>
      <span className="flex flex-col whitespace-nowrap">
        <span className="text-label font-medium text-ink">{title}</span>
        <span className="text-caption text-muted">{sub}</span>
      </span>
    </div>
  );
}

function Phone() {
  return (
    <motion.div
      initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      data-phone
      className="absolute left-1/2 top-0 flex h-[620px] w-[300px] -translate-x-1/2 flex-col overflow-hidden rounded-[48px] border-[1.5px] border-[#3a4669] p-[9px]"
      style={{ backgroundImage: "linear-gradient(115.82deg, #26334f 0%, #0a1229 71.43%)" }}
    >
      <div className="relative flex flex-1 flex-col overflow-hidden rounded-[40px] bg-panel">
        <div className="flex justify-between px-[26px] pb-2 pt-4 text-ink">
          <span className="text-label font-medium">7:42</span>
          <span className="text-caption">●●●</span>
        </div>

        <div className="flex items-center gap-2 px-3.5 pb-2.5 pt-1.5">
          <span className="grid size-7 place-items-center rounded-[14px] bg-brand text-caption text-white">PV</span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-label font-medium text-ink">Peppersoup Villa</span>
            <span className="text-caption text-muted">Lekki Phase 1</span>
          </span>
          <span className="rounded-full bg-badge px-2 py-[3px] text-caption text-brand">Table 4</span>
        </div>

        <div className="px-3">
          <div
            className="flex h-[104px] items-center overflow-hidden rounded-2xl py-3 pl-3"
            style={{ backgroundImage: "linear-gradient(126.33deg, #fcf2e8 0%, #f7dbc7 76.92%)" }}
          >
            <span className="flex min-w-0 flex-1 flex-col gap-0.5 whitespace-nowrap">
              <span className="text-caption text-[#a4562a]">Chef&apos;s special</span>
              <span className="text-label font-medium text-ink">Catfish pepper soup</span>
              <span className="text-label font-medium text-ink">₦6,500</span>
            </span>
            <img data-soup src="/illustrations/dish-soup.svg" alt="" width={116} height={116} className="size-[116px] shrink-0" />
          </div>
        </div>

        <div className="flex gap-1.5 px-3.5 pb-1.5 pt-3">
          {chips.map((c) => (
            <span
              key={c}
              className={cn(
                "shrink-0 rounded-full px-2.5 py-[5px] text-caption",
                c === "Rice" ? "bg-ink text-white" : "border border-line text-ink-2",
              )}
            >
              {c}
            </span>
          ))}
        </div>

        {dishes.map((d) => (
          <div key={d.name} className={cn("flex items-center gap-2.5 px-3.5 py-2", d.soldOut && "opacity-45")}>
            <img src={`/illustrations/${d.img}.svg`} alt="" width={46} height={46} className="size-[46px] shrink-0" />
            <span className="flex min-w-0 flex-1 flex-col gap-px overflow-hidden whitespace-nowrap">
              <span className="text-label font-medium text-ink">{d.name}</span>
              <span className="text-caption text-muted">{d.note}</span>
            </span>
            <span className="text-label font-medium text-ink">{d.price}</span>
            {!d.soldOut && <span className="grid size-6 shrink-0 place-items-center rounded-xl border border-line text-body-sm text-brand">+</span>}
          </div>
        ))}

        <motion.div
          variants={{ hidden: { y: 70 }, show: { y: 0, transition: { type: "spring", stiffness: 260, damping: 26, delay: 0.5 } } }}
          className="absolute left-3 top-[544px] flex h-11 w-[258px] items-center gap-2 rounded-2xl bg-brand px-3 py-2.5 shadow-[0_12px_24px_-10px_rgba(31,59,138,0.5)]"
        >
          <span className="grid size-[22px] place-items-center rounded-[7px] bg-white/18 text-caption text-white">2</span>
          <span className="flex-1 text-label font-medium text-white">View order</span>
          <span className="text-label font-medium text-white">₦8,300</span>
        </motion.div>
      </div>
      <span className="absolute left-[106.5px] top-[16.5px] h-6 w-[84px] rounded-xl bg-[#05070f]" />
    </motion.div>
  );
}

export function Features() {
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: stage.current, start: "top bottom", end: "bottom top", scrub: 0.8 };
        gsap.fromTo("[data-phone]", { y: 40 }, { y: -40, ease: "none", scrollTrigger: st });
        gsap.fromTo("[data-float='a']", { y: 70 }, { y: -50, ease: "none", scrollTrigger: st });
        gsap.fromTo("[data-float='b']", { y: 110 }, { y: -90, ease: "none", scrollTrigger: st });
        gsap.fromTo("[data-soup]", { rotate: -25 }, { rotate: 20, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: stage },
  );

  return (
    <section id="features" aria-labelledby="features-title" className="bg-brand-tint py-20 sm:py-24 lg:py-[120px]">
      <div className="container-page flex flex-col gap-14 lg:gap-[72px]">
        <div className="flex flex-col items-center gap-14 xl:flex-row xl:gap-[96px]">
          <Reveal className="flex min-w-0 flex-1 flex-col items-start gap-5">
            <SectionTitle id="features-title">
              Put your floor <br className="hidden sm:block" />
              on autopilot
            </SectionTitle>
            <p className="max-w-[500px] text-body-lg text-ink-2">
              Every table gets its own QR code. Guests open your menu, pick sizes and extras, and pay by card or transfer without waiting for the bill. Your team spends the night on hospitality, not on running card machines.
            </p>
            <Button href={site.signUpUrl} arrow>
              {site.ctaLabel}
            </Button>
          </Reveal>

          <div ref={stage} className="relative h-[620px] w-full max-w-[552px] shrink-0">
            <Phone />
            <div data-float="a" className="absolute left-[max(0px,calc(50%-276px))] top-[330px] z-10 max-sm:-left-1">
              <FloatingCard
                className="relative"
                icon="check"
                iconClass="bg-positive-bg text-positive"
                title="Table 9 paid"
                sub="₦14,800 by transfer"
                shadow="0 24px 40px -13px rgba(13,23,54,0.14)"
              />
            </div>
            <div data-float="b" className="absolute left-[calc(50%+94px)] top-[440px] z-10 max-sm:left-auto max-sm:-right-1">
              <FloatingCard
                className="relative"
                icon="clock"
                iconClass="bg-badge text-brand"
                title="Ready in 12 min"
                sub="Kitchen · Table 4"
                shadow="0 24px 40px -13px rgba(13,23,54,0.16)"
              />
            </div>
          </div>
        </div>

        <Reveal stagger={0.08} className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <RevealItem
              key={c.title}
              className="flex flex-col gap-2.5 rounded-[20px] border border-line bg-panel p-6 transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(13,23,54,0.18)] lg:h-[220px]"
            >
              <FeatureIcon name={c.icon} />
              <span className="h-2.5" aria-hidden />
              <h3 className="text-h3 font-medium text-ink">{c.title}</h3>
              <p className="text-body-sm text-ink-2">{c.body}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
