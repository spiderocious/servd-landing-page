"use client";

import type { ReactNode } from "react";
import { openDemo } from "@/components/demo/open-demo";

/** Any button that opens the booking popup. Styling is up to the caller. */
export function DemoButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => openDemo()} className={className}>
      {children}
    </button>
  );
}
