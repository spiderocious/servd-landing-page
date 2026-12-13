import Link from "next/link";
import type { ComponentProps } from "react";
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

type ButtonProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
};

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
      className={cn(
        "group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-button font-medium whitespace-nowrap",
        "transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98]",
        variants[variant],
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden
          className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5"
        >
          →
        </span>
      )}
    </Link>
  );
}
