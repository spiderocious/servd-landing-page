"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  /** Stagger direct children marked with <RevealItem>. */
  stagger?: number;
};

const ease = [0.16, 1, 0.3, 1] as const;

/** Fades + lifts content in once it scrolls into view. */
export function Reveal({
  delay = 0,
  y = 24,
  stagger,
  children,
  ...props
}: RevealProps) {
  const reduce = useReducedMotion();
  if (stagger !== undefined) {
    return (
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: stagger, delayChildren: delay } },
        }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  y = 24,
  children,
  ...props
}: HTMLMotionProps<"div"> & { y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: reduce ? { opacity: 1 } : { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
