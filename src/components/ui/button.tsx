"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { openDemo } from "@/components/demo/open-demo";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "light" | "dark" | "deep";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white hover:bg-[#19317a] active:bg-[#162c6e] shadow-[0_1px_0_rgba(255,255,255,0.12)_inset]",
  secondary:
    "border border-line text-ink bg-panel hover:bg-soft hover:border-[#d3d2cd]",
  light: "bg-panel text-ink hover:bg-brand-tint",
  dark: "bg-ink text-white hover:bg-[#33302b]",
  deep: "bg-brand-deep text-white hover:bg-[#16224a]",
};

export const buttonClass = (variant: Variant = "primary", className?: string) =>
  cn(
    "group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-button font-medium whitespace-nowrap",
    "transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98]",
    variants[variant],
    className,
  );

type Look = { variant?: Variant; arrow?: boolean; className?: string };

type ButtonProps = Omit<ComponentProps<typeof Link>, "className"> & Look;

function Arrow() {
  return (
    <span aria-hidden className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5">
      →
    </span>
  );
}

/** Pill button — Figma component "Button" (Primary / Secondary). */
export function Button({
  variant = "primary",
  arrow = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <Link
      className={buttonClass(variant, className)}
      {...props}
    >
      <span>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

/** Same pill, but it opens the demo booking popup. `plan` preselects a plan in the form. */
export function DemoButton({ variant = "primary", arrow = false, className, plan, onClick, children }: Look & { plan?: string; onClick?: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        openDemo({ plan });
      }}
      className={buttonClass(variant, className)}
    >
      <span>{children}</span>
      {arrow && <Arrow />}
    </button>
  );
}
