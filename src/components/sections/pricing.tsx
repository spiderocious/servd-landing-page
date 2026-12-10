"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

type Cycle = "monthly" | "annually";

/** Annual prices from Figma. "2 months free" → annual = 10 × monthly. */
const plans = [
  {
    name: "Starter plan",
    annual: 60_000,
    tagline: "For a single small restaurant",
    features: ["1 kitchen screen", "5 staff accounts", "QR ordering and payments", "Basic reports", "AI Snap menu"],
    addOn: { label: "Extra kitchen screen", annual: 30_000 },
  },
  {
    name: "Pro plan",
    annual: 112_500,
    tagline: "For busy restaurants growing fast",
    features: ["2 kitchen access", "10 staff accounts", "AI Snap menu", "Full reports and CSV export", "Custom staff roles"],
  },
  {
    name: "Business plan",
    annual: 285_000,
    tagline: "For large kitchens with several chefs",
    features: ["Unlimited kitchen access", "Unlimited staff", "Everything in Pro", "Accounting integrations", "Priority support"],
    highlighted: true,
  },
];

const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
const priceFor = (annual: number, cycle: Cycle) => (cycle === "annually" ? annual : annual / 10);

function CycleSwitch({ cycle, onChange }: { cycle: Cycle; onChange: (c: Cycle) => void }) {
  const options: { id: Cycle; label: string }[] = [
    { id: "monthly", label: "Monthly" },
    { id: "annually", label: "Annually" },
  ];
  return (
    <div role="radiogroup" aria-label="Billing cycle" className="flex gap-1 rounded-full border border-line bg-soft p-1">
      {options.map((o) => {
        const active = cycle === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "relative flex items-center gap-2 rounded-full px-4 py-2 text-body-sm transition-colors",
              active ? "text-ink" : "text-ink-2 hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId="cycle-pill"
                className="absolute inset-0 rounded-full bg-panel shadow-[0_1px_3px_-1px_rgba(13,23,54,0.08)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{o.label}</span>
            {o.id === "annually" && (
              <span className="relative rounded-md bg-positive-bg px-2 py-px text-caption whitespace-nowrap text-positive">2 months free</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function Price({ value, period }: { value: string; period: string }) {
  return (
    <div className="flex items-baseline gap-1.5 whitespace-nowrap">
      <span className="relative inline-flex overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: "60%", opacity: 0, filter: "blur(4px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-60%", opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-price font-medium text-ink tabular-nums"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="text-body-sm text-muted">{period}</span>
    </div>
  );
}

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("annually");
  const period = cycle === "annually" ? "/ year" : "/ month";

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="container-page flex flex-col items-center gap-4 py-20 sm:py-24 lg:py-[120px]">
      <Reveal className="flex flex-col items-center gap-4 text-center">
        <SectionTitle id="pricing-title" className="text-center">
          Choose the right plan <br className="hidden sm:block" />
          for your restaurant
        </SectionTitle>
        <p className="text-body text-ink-2 text-balance">
          Every plan starts with a free month. Upgrade any time and only pay the difference.
        </p>
        <CycleSwitch cycle={cycle} onChange={setCycle} />
      </Reveal>

      <div className="h-7 w-1" aria-hidden />

      <Reveal stagger={0.08} className="grid w-full grid-cols-1 items-start gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((p) => (
          <RevealItem
            key={p.name}
            className={cn(
              "flex flex-col overflow-hidden rounded-[18px] bg-panel",
              p.highlighted ? "border-[1.5px] border-brand md:col-span-2 lg:col-span-1" : "border border-line",
            )}
          >
            <div className={cn("flex flex-col gap-2 border-b border-line p-6", p.highlighted && "bg-badge")}>
              <h3 className="text-h3 font-medium whitespace-nowrap text-ink">{p.name}</h3>
              <Price value={naira(priceFor(p.annual, cycle))} period={period} />
              <p className="text-body-sm text-muted">{p.tagline}</p>
              <Button href={site.signUpUrl} variant={p.highlighted ? "primary" : "secondary"} className="w-full">
                Start free month
              </Button>
            </div>
            <ul className="flex flex-col gap-2.5 px-6 py-[22px]">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <span aria-hidden className="text-body-sm text-positive">
                    ✓
                  </span>
                  <span className="text-body text-ink">{f}</span>
                </li>
              ))}
            </ul>
            {p.addOn && (
              <p className="px-6 pb-6 text-caption text-muted">
                {p.addOn.label} {naira(priceFor(p.addOn.annual, cycle))} {period}
              </p>
            )}
          </RevealItem>
        ))}
      </Reveal>

      <p className="text-center text-caption text-muted">
        {cycle === "annually" ? "Billed once a year." : "Billed every month."} Prices exclude VAT.
      </p>
    </section>
  );
}
