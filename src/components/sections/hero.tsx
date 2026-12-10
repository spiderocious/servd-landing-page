"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1, ease, delay },
  });

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="container-page flex flex-col items-center gap-6 pb-14 pt-16 text-center sm:pt-24 lg:gap-7 lg:pb-16 lg:pt-[120px]"
    >
      <motion.a
        href="#get-started"
        {...rise(0)}
        className="group inline-flex max-w-full items-center gap-2 rounded-full bg-badge py-1 pl-1.5 pr-3 transition-colors hover:bg-[#d2defa]"
      >
        <span className="rounded-full bg-brand px-2 py-px text-label font-medium text-white">New</span>
        <span className="truncate text-label font-medium text-brand">
          AI Snap turns your paper menu into a live one
        </span>
      </motion.a>

      <h1 id="hero-title" className="text-hero font-medium text-ink">
        {["Fuller tables.", "Faster bills."].map((line, i) => (
          <span key={line} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <motion.span
              className="block"
              initial={reduce ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, ease, delay: 0.08 + i * 0.09 }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.p {...rise(0.3)} className="max-w-[560px] text-body-lg text-ink-2 text-pretty">
        {site.description}
      </motion.p>

      <motion.div {...rise(0.4)} className="flex flex-wrap items-start justify-center gap-2.5">
        <Button href={site.signUpUrl} arrow>
          Start free month
        </Button>
        <Button href="#how-it-works" variant="secondary">
          See how it works
        </Button>
      </motion.div>
    </section>
  );
}
