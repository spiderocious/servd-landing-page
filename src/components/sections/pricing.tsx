"use client";

import { useState } from "react";
import { openDemo } from "@/components/demo/open-demo";
import { cycles, naira, plans, priceFor, type Cycle } from "@/lib/plans";
import { site } from "@/lib/site";

function Tick({ strong }: { strong?: boolean }) {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={strong ? "#ff5a1f" : "#1f1f23"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-[3px] flex-none">
      <path d="M3 9.5l4 4 8-9" />
    </svg>
  );
}

/** Pricing with a Monthly / Quarterly / Annually switch. Every button opens the booking popup. */
export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("monthly");

  return (
    <div className="section-gap">
      <section id="pricing" aria-labelledby="pricing-title" className="bg-cream text-charcoal">
        <div className="mx-auto box-content max-w-[1088px] px-[clamp(20px,4vw,40px)] py-[clamp(60px,8vw,112px)]">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-2 text-[14px] text-cream-ink">
              <span aria-hidden className="h-3 w-2 bg-accent" />
              Pricing
            </div>
            <h2 id="pricing-title" className="reveal mt-[18px] text-[clamp(36px,4.1vw,56px)] leading-[1.06] font-normal tracking-[-0.03em] text-balance">
              Choose the right plan for your restaurant
            </h2>
            <p className="mt-[18px] max-w-[480px] text-[18px] leading-normal text-balance text-cream-ink">
              Every plan starts with a {site.trialDays}‑day free trial. Upgrade any time and only pay the difference.
            </p>
            <div role="group" aria-label="Billing period" className="mt-8 flex gap-1 rounded-xl bg-[#e9e9e3] p-1">
              {(Object.keys(cycles) as Cycle[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cycle === c}
                  onClick={() => setCycle(c)}
                  className={`min-h-11 cursor-pointer rounded-[9px] px-[18px] text-[14px] font-medium text-charcoal transition-colors max-[359px]:px-3 ${cycle === c ? "bg-white" : "bg-transparent"}`}
                >
                  {cycles[c].label}
                </button>
              ))}
            </div>
            <span className="mt-3 text-[14px] text-cream-ink">Pay annually and get 2 months free</span>
          </div>

          <div className="reveal mx-auto mt-10 grid grid-cols-1 items-end gap-5 max-[999px]:max-w-[680px] min-[1000px]:grid-cols-3 min-[1000px]:items-stretch">
            {plans.map((p) => {
              const card = (
                <div
                  className={`box-border flex flex-col gap-6 bg-white max-[699px]:min-h-0 max-[699px]:p-6 min-[700px]:max-[999px]:grid min-[700px]:max-[999px]:min-h-0 min-[700px]:max-[999px]:grid-cols-2 min-[700px]:max-[999px]:grid-rows-[auto_auto_1fr] min-[700px]:max-[999px]:gap-x-8 min-[700px]:max-[999px]:gap-y-5 ${
                    p.highlighted ? "min-h-[468px] flex-1 rounded-[22px] p-[27px]" : "min-h-[470px] rounded-3xl border border-cream-line p-7 min-[1000px]:mt-[46px]"
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[22px] font-medium">{p.name}</h3>
                    <p className="text-[15.5px] leading-normal text-cream-ink min-[1000px]:max-[1180px]:min-h-[3em]">{p.tagline}</p>
                  </div>
                  <div className="flex items-center gap-3 min-[1000px]:max-[1180px]:flex-col min-[1000px]:max-[1180px]:items-start max-[359px]:flex-col max-[359px]:items-start">
                    <span className="text-[44px] leading-none font-medium tracking-[-0.05em] tabular-nums">{naira(priceFor(p.annual, cycle))}</span>
                    <span className="text-[14px] leading-[1.45] text-cream-ink">
                      {cycles[cycle].period.replace(/^./, (c) => c.toUpperCase())}
                      <br />
                      Excludes VAT
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => openDemo()}
                    className="lift-btn inline-flex min-h-12 cursor-pointer items-center justify-center rounded-xl bg-charcoal px-5 text-[15px] font-medium text-white min-[700px]:max-[999px]:self-start"
                  >
                    {p.name === "Starter" ? "Book a demo" : site.ctaLabel}
                  </button>
                  <ul className="flex flex-col gap-[13px] min-[700px]:max-[999px]:col-start-2 min-[700px]:max-[999px]:row-span-3 min-[700px]:max-[999px]:row-start-1">
                    {p.features.map((f) => {
                      const strong = f.startsWith("Everything in");
                      return (
                        <li key={f} className={`flex gap-3 text-[16px] leading-[1.45] ${strong ? "font-medium" : ""}`}>
                          <Tick strong={strong} />
                          {f}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
              return p.highlighted ? (
                <div key={p.name} className="box-border flex flex-col rounded-3xl bg-brand p-0.5">
                  <div className="flex min-h-[46px] items-center justify-center text-[14px] font-medium text-white">{p.banner}</div>
                  {card}
                </div>
              ) : (
                <div key={p.name}>{card}</div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
