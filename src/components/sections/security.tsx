"use client";

/* eslint-disable @next/next/no-img-element */
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/cn";

const ease = [0.16, 1, 0.3, 1] as const;

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex w-full items-center justify-between gap-3">
      <span className="text-caption text-white">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        className="relative h-[18px] w-[30px] shrink-0 rounded-full"
      >
        <img src="/icons/toggle-dark-off.svg" alt="" width={30} height={18} className={cn("absolute inset-0 h-[18px] w-[30px] transition-opacity duration-300", on && "opacity-0")} />
        <img src="/icons/toggle-dark-on.svg" alt="" width={30} height={18} className={cn("absolute inset-0 h-[18px] w-[30px] transition-opacity duration-300", !on && "opacity-0")} />
      </button>
    </div>
  );
}

type Decision = "pending" | "approved" | "declined";

const tag: Record<Decision, { label: string; className: string }> = {
  pending: { label: "Needs approval", className: "bg-badge text-brand" },
  approved: { label: "Refunded", className: "bg-positive-bg text-positive" },
  declined: { label: "Declined", className: "bg-soft text-ink-2" },
};

function ApprovalIllustration() {
  const [waiters, setWaiters] = useState(false);
  const [managers, setManagers] = useState(true);
  const [decision, setDecision] = useState<Decision>("pending");
  const needsApproval = managers && !waiters;

  return (
    <div
      className="relative flex aspect-square w-full max-w-[480px] shrink-0 flex-col justify-center gap-3.5 overflow-hidden rounded-[20px] p-4 sm:rounded-[28px] sm:p-7"
      style={{ background: "radial-gradient(41.67% 41.67% at 66.67% 33.33%, rgba(107,143,242,0.35) 0%, rgba(107,143,242,0) 100%), #0d1735" }}
    >
      <div className="w-full px-[18px] max-sm:px-2">
        <div className="flex w-full flex-col gap-[9px] rounded-2xl border border-white/14 bg-white/8 px-3.5 py-3">
          <Toggle label="Waiters can issue refunds" on={waiters} onChange={setWaiters} />
          <Toggle label="Managers approve refunds" on={managers} onChange={setManagers} />
        </div>
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease, delay: 0.2 }}
        className="flex w-full flex-col gap-2.5 rounded-2xl bg-panel p-4 shadow-[0_30px_50px_-17px_rgba(13,23,54,0.8)]"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-[14px] bg-[#b8411a] text-caption text-white">TK</span>
          <span className="flex min-w-0 flex-1 flex-col whitespace-nowrap">
            <span className="text-label font-medium text-ink">Refund request</span>
            <span className="truncate text-caption text-muted">Tunde, waiter · Table 9</span>
          </span>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={needsApproval ? decision : "auto"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className={cn(
                "shrink-0 rounded-full px-2 py-0.5 text-caption whitespace-nowrap",
                needsApproval ? tag[decision].className : "bg-positive-bg text-positive",
              )}
            >
              {needsApproval ? tag[decision].label : "Auto-approved"}
            </motion.span>
          </AnimatePresence>
        </div>
        <p className="text-h4 font-medium whitespace-nowrap text-ink">₦4,500</p>
        <p className="text-caption whitespace-nowrap text-muted">Party jollof · sent out cold</p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={!needsApproval}
            onClick={() => setDecision((d) => (d === "declined" ? "pending" : "declined"))}
            className="flex-1 rounded-[10px] border border-line bg-panel p-[9px] text-label font-medium text-ink transition-colors hover:bg-soft disabled:opacity-50"
          >
            Decline
          </button>
          <button
            type="button"
            disabled={!needsApproval}
            onClick={() => setDecision((d) => (d === "approved" ? "pending" : "approved"))}
            className="flex-1 rounded-[10px] bg-brand p-[9px] text-label font-medium text-white transition-colors hover:bg-[#19317a] disabled:opacity-50"
          >
            Approve
          </button>
        </div>
      </motion.div>
    </div>
  );
}

const points = [
  { title: "Owner controls", body: "The owner account manages billing and staff. Everyone else sees only what their role needs." },
  { title: "Refund approvals", body: "Refunds can need a manager's sign-off, so nothing leaves the till without a record." },
  { title: "Tax-ready receipts", body: "Print your TIN and tax numbers on receipts, round to the nearest naira and download a VAT report." },
  { title: "Every sale on record", body: "Every paid order, newest first, with its receipt one tap away. Search by order number or table." },
];

export function Security() {
  return (
    <section id="security" aria-labelledby="security-title" className="bg-brand-tint py-20 sm:py-24 lg:py-[120px]">
      <div className="container-page flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-[96px]">
        <Reveal className="w-full max-w-[480px] shrink-0">
          <ApprovalIllustration />
        </Reveal>

        <div className="flex min-w-0 flex-1 flex-col gap-9">
          <Reveal>
            <SectionTitle id="security-title" className="text-pretty">
              Your money and your guests&apos; data, handled properly
            </SectionTitle>
          </Reveal>
          <Reveal stagger={0.08} className="grid grid-cols-1 gap-x-7 gap-y-9 sm:grid-cols-2">
            {points.map((p) => (
              <RevealItem key={p.title} className="flex flex-col gap-2 border-t border-line pt-[18px]">
                <h3 className="text-h3 font-medium text-ink">{p.title}</h3>
                <p className="text-body-sm text-ink-2">{p.body}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
