import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Heading/H2 — 56/58, -3.5%. Lines are split on purpose in Figma. */
export function SectionTitle({
  children,
  className,
  as: Tag = "h2",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "h2" | "h3";
}) {
  return (
    <Tag id={id} className={cn("text-h2 font-medium text-balance text-ink", className)}>
      {children}
    </Tag>
  );
}
