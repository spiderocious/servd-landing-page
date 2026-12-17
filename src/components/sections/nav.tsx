"use client";

import { useEffect, useRef, useState } from "react";
import { openDemo } from "@/components/demo/open-demo";
import { Logo } from "@/components/ui/logo";
import { navLinks } from "@/lib/nav-links";

/** Floating dark bar. On narrow screens the links fold into a menu button. */
export function Nav() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => bar.current && !bar.current.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div className="sticky top-0 z-20 h-0">
      <div className="flex justify-center px-5 pt-6">
        <header
          ref={bar}
          className="relative flex min-h-14 w-full max-w-[680px] items-center justify-between gap-5 rounded-2xl bg-[rgb(52_49_48/0.82)] py-1 pr-1.5 pl-[18px] backdrop-blur-[14px] max-[760px]:gap-1.5 max-[760px]:pr-1 max-[359px]:pl-3"
        >
          <a href="#top" aria-label="Servd, back to top" className="py-[11px] max-[760px]:mr-auto">
            <Logo tone="light" width={96} className="max-[359px]:w-[84px]" />
          </a>
          <nav aria-label="Main" className="flex gap-7 max-[760px]:hidden">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="py-[13px] text-[14px] font-medium text-[#ededea] transition-opacity hover:opacity-70">
                {l.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              setOpen(false);
              openDemo();
            }}
            className="lift-btn inline-flex min-h-11 flex-none cursor-pointer items-center justify-center rounded-xl bg-white px-3.5 text-[14px] font-medium whitespace-nowrap text-charcoal"
          >
            Book a demo
          </button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="hidden size-11 flex-none cursor-pointer items-center justify-center rounded-xl text-white max-[760px]:flex"
          >
            <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d={open ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h14M3 14h14"} />
            </svg>
          </button>
          {open && (
            <nav
              id="site-menu"
              aria-label="Menu"
              className="fade-in absolute top-[calc(100%+8px)] right-0 left-0 flex flex-col rounded-2xl bg-[#343130] px-[18px] py-2 min-[761px]:hidden"
            >
              {navLinks.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-[52px] items-center text-[17px] font-medium text-white ${i ? "border-t border-[#55514f]" : ""}`}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}
        </header>
      </div>
    </div>
  );
}
