"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { DemoButton } from "@/components/ui/button";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/cn";
import { planId } from "@/lib/demo-request";
import { cycles, naira, plans, priceFor, type Cycle } from "@/lib/plans";
import { site } from "@/lib/site";

function CycleSwitch({ cycle, onChange }: { cycle: Cycle; onChange: (c: Cycle) => void }) {
  return (
    <div role="group" aria-label="Billing cycle" className="flex gap-1 rounded-full border border-line bg-soft p-1">
      {(Object.keys(cycles) as Cycle[]).map((id) => {
        const active = cycle === id;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(id)}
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
            <span className="relative">{cycles[id].label}</span>
            {id === "annually" && (
              <span className="relative hidden rounded-md bg-positive-bg sm:inline px-2 py-px text-caption whitespace-nowrap text-positive">2 months free</span>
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
  const { period } = cycles[cycle];

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="container-page flex flex-col items-center gap-4 py-20 sm:py-24 lg:py-[120px]">
      <Reveal className="flex flex-col items-center gap-4 text-center">
        <SectionTitle id="pricing-title" className="text-center">
          Choose the right plan <br className="hidden sm:block" />
          for your restaurant
        </SectionTitle>
        <p className="text-body text-ink-2 text-balance">
          Every plan starts with a {site.trialDays}-day free trial. Upgrade any time and only pay the difference.
        </p>
        <CycleSwitch cycle={cycle} onChange={setCycle} />
        <p className="text-caption text-positive sm:hidden">2 months free when you pay annually</p>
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
              <p className="-mt-1.5 text-caption text-muted">Excludes VAT</p>
              <p className="text-body-sm text-ink-2">{p.tagline}</p>
              <DemoButton plan={planId(p.name)} variant={p.highlighted ? "primary" : "secondary"} className="w-full">
                {site.ctaLabel}
              </DemoButton>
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
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
