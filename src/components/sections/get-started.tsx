"use client";

/* eslint-disable @next/next/no-img-element */
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

const found = [
  { img: "dish-jollof-44", label: "Rice · 6" },
  { img: "dish-soup-44", label: "Soups · 8" },
  { img: "dish-suya-44", label: "Grills · 5" },
];

function SnapProgress() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }} className="flex w-full flex-col gap-3 rounded-[18px] bg-panel p-[18px] shadow-[0_30px_50px_-17px_rgba(13,23,54,0.8)]">
      <div className="flex items-center gap-2.5">
        <span className="grid size-[30px] shrink-0 place-items-center rounded-[9px] bg-brand text-caption text-white">✦</span>
        <span className="min-w-0 flex-1 text-label font-medium text-ink">Reading your menu</span>
        <span className="text-caption whitespace-nowrap text-muted">Sample</span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-brand-tint">
        <motion.span
          className="absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-[#1f3b8a] to-brand-sky"
          style={{ originX: 0 }}
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.2 } } }}
        />
      </div>
      <div className="flex gap-2">
        {found.map((f, i) => (
          <motion.div
            key={f.label}
            variants={{ hidden: { opacity: 0, scale: 0.9, y: 8 }, show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease, delay: 0.7 + i * 0.5 } } }}
            className="flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl border border-[#eeede9] p-2"
          >
            <img src={`/illustrations/${f.img}.svg`} alt="" width={44} height={44} className="size-11" />
            <span className="text-caption whitespace-nowrap text-ink">{f.label}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

const checklist = [
  { label: "Menus loaded", meta: "3 menus", done: true },
  { label: "Staff roles set", meta: "12 people", done: true },
  { label: "Kitchen screens paired", meta: "2 screens", done: true },
  { label: "Table codes printed", meta: "Next", done: false },
];

function SetupChecklist() {
  return (
    <motion.ul initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }} className="flex w-full flex-col rounded-[18px] bg-panel px-[18px] py-2 shadow-[0_30px_50px_-17px_rgba(13,23,54,0.35)]">
      {checklist.map((c, i) => (
        <li key={c.label} className={cn("flex items-center gap-3 py-3", i < checklist.length - 1 && "border-b border-[#eeede9]")}>
          {c.done ? (
            <motion.span
              variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: "spring", stiffness: 400, damping: 18, delay: 0.3 + i * 0.25 } } }}
              className="grid size-[22px] shrink-0 place-items-center rounded-[11px] bg-positive-bg text-caption text-positive"
            >
              ✓
            </motion.span>
          ) : (
            <span className="size-[22px] shrink-0 rounded-[11px] border border-dashed border-[#c9c7c1] bg-brand-tint" />
          )}
          <span className="min-w-0 flex-1 text-body text-ink">{c.label}</span>
          <span className="text-caption whitespace-nowrap text-muted">{c.meta}</span>
        </li>
      ))}
    </motion.ul>
  );
}

const team = [
  { initials: "FA", color: "#1e3a8a" },
  { initials: "KO", color: "#2f9e6b" },
  { initials: "BM", color: "#b8411a" },
];

export function GetStarted() {
  return (
    <section id="get-started" aria-labelledby="start-title" className="container-page flex flex-col items-center gap-10 pb-20 sm:pb-24 lg:gap-11 lg:pb-[120px]">
      <Reveal className="flex flex-col items-center gap-3 text-center">
        <SectionTitle id="start-title" className="text-center">
          Get started tonight
        </SectionTitle>
        <p className="text-body text-ink-2">Two ways to go live, both free for your first month.</p>
      </Reveal>

      <Reveal stagger={0.1} className="grid w-full grid-cols-1 gap-3.5 lg:grid-cols-2">
        <RevealItem className="flex flex-col items-start gap-3.5 overflow-hidden rounded-[20px] bg-brand-deep p-6 sm:p-10 lg:h-[540px]">
          <h3 className="text-h4 font-medium text-white">Snap your menu yourself</h3>
          <p className="max-w-[440px] text-body text-on-dark-muted">
            Photograph your paper menu, check what AI Snap pulled out, print your table codes and take your first order the same evening.
          </p>
          <Button href={site.signUpUrl} variant="light" arrow>
            Start free month
          </Button>
          <div className="min-h-8 flex-1" aria-hidden />
          <SnapProgress />
        </RevealItem>

        <RevealItem className="flex flex-col items-start gap-3.5 overflow-hidden rounded-[20px] bg-brand-tint p-6 sm:p-10 lg:h-[540px]">
          <h3 className="text-h4 font-medium text-ink">Let our team set you up</h3>
          <p className="max-w-[440px] text-body text-ink-2">
            Running a busy kitchen? We&apos;ll load your menus, staff roles and kitchen screens with you, step by step.
          </p>
          <div className="flex items-center gap-2.5">
            <div className="flex">
              {team.map((t, i) => (
                <span
                  key={t.initials}
                  className={cn("grid size-8 place-items-center rounded-2xl border-2 border-brand-tint text-caption text-white", i < team.length - 1 && "-mr-1.5")}
                  style={{ background: t.color }}
                >
                  {t.initials}
                </span>
              ))}
            </div>
            <span className="text-body-sm text-ink-2">Setup team · sample names</span>
          </div>
          <Button href="/book-setup" variant="dark" arrow>
            Book a setup call
          </Button>
          <div className="min-h-8 flex-1" aria-hidden />
          <SetupChecklist />
        </RevealItem>
      </Reveal>
    </section>
  );
}
