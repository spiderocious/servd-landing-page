"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

type NavLink = { label: string; href: string; description?: string };
type NavItem = { label: string; href: string; children?: NavLink[] };

const items: NavItem[] = [
  {
    label: "Product",
    href: "#product",
    children: [
      { label: "QR table ordering", href: "#features", description: "Guests order and pay from their seat" },
      { label: "Kitchen screens", href: "#how-it-works", description: "Every ticket, in order, on time" },
      { label: "AI Snap menu", href: "#get-started", description: "Photo of your paper menu to live menu" },
      { label: "Sales and payouts", href: "#money", description: "Money in, VAT and next payout" },
    ],
  },
  {
    label: "Restaurants",
    href: "#restaurants",
    children: [
      { label: "Fine dining", href: "#restaurants", description: "Courses, add-ons and service charge" },
      { label: "Bars and lounges", href: "#restaurants", description: "Open tabs that close themselves" },
    ],
  },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

const ease = [0.16, 1, 0.3, 1] as const;

function Lockup() {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="relative block h-[23px] w-[100px] shrink-0">
      <Image src="/brand/servd-lockup.svg" alt="" width={104} height={24} priority className="block h-[24px] w-[104px] max-w-none -translate-y-px" />
    </Link>
  );
}

function Dropdown({ item }: { item: NavItem & { children: NavLink[] } }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div className="relative" onPointerEnter={show} onPointerLeave={hide} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className="flex items-center gap-1.5 rounded-[10px] px-3 py-2.5 text-body-sm text-ink transition-colors hover:bg-soft"
      >
        {item.label}
        <span aria-hidden className={cn("text-caption text-ink-2 transition-transform duration-300", open && "rotate-180")}>
          ⌄
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.22, ease }}
            className="absolute left-1/2 top-full z-50 w-[280px] -translate-x-1/2 origin-top pt-2"
          >
            <ul className="rounded-2xl border border-line bg-panel p-1.5 shadow-[0_24px_40px_-13px_rgba(13,23,54,0.16)]">
              {item.children.map((child) => (
                <li key={child.label}>
                  <a
                    href={child.href}
                    onClick={() => setOpen(false)}
                    className="flex flex-col rounded-[10px] px-3 py-2.5 transition-colors hover:bg-soft"
                  >
                    <span className="text-label font-medium text-ink">{child.label}</span>
                    {child.description && <span className="text-caption text-muted">{child.description}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || menuOpen ? "border-line" : "border-transparent",
        scrolled && !menuOpen ? "bg-panel/85 backdrop-blur-xl backdrop-saturate-150" : "bg-panel",
      )}
    >
      <nav aria-label="Main" className="container-page flex h-[64px] items-center gap-5 lg:h-[74px]">
        <Lockup />

        <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {items.map((item) =>
            item.children ? (
              <Dropdown key={item.label} item={item as NavItem & { children: NavLink[] }} />
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="rounded-[10px] px-3 py-2.5 text-body-sm text-ink transition-colors hover:bg-soft"
              >
                {item.label}
              </a>
            ),
          )}
        </div>

        <div className="ml-auto flex items-center gap-5 lg:ml-0">
          <Button href={site.signInUrl} variant="secondary" className="hidden sm:inline-flex">
            Sign in
          </Button>
          <Button href={site.signUpUrl} className="hidden sm:inline-flex">
            {site.ctaLabel}
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="relative -mr-2 grid size-10 place-items-center rounded-full transition-colors hover:bg-soft lg:hidden"
          >
            <span className="relative block h-3 w-[18px]">
              <span
                className={cn(
                  "absolute left-0 top-0 h-[1.5px] w-full rounded-full bg-ink transition-transform duration-300 ease-out-expo",
                  menuOpen && "translate-y-[5.25px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-[1.5px] w-full rounded-full bg-ink transition-transform duration-300 ease-out-expo",
                  menuOpen && "-translate-y-[5.25px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-[65px] z-40 overflow-y-auto bg-panel lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}
              className="container-page flex flex-col py-4"
            >
              {items.flatMap((item) => [
                <motion.li
                  key={item.label}
                  variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
                  className="border-b border-line"
                >
                  <a href={item.href} onClick={() => setMenuOpen(false)} className="block py-4 text-h4 font-medium text-ink">
                    {item.label}
                  </a>
                  {item.children && (
                    <ul className="-mt-1 grid grid-cols-2 gap-x-4 gap-y-1 pb-4">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <a href={c.href} onClick={() => setMenuOpen(false)} className="block py-1.5 text-body-sm text-ink-2">
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>,
              ])}
              <motion.li
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
                className="mt-6 flex flex-col gap-3"
              >
                <Button href={site.signUpUrl} arrow className="w-full py-3.5">
                  {site.ctaLabel}
                </Button>
                <Button href={site.signInUrl} variant="secondary" className="w-full py-3.5">
                  Sign in
                </Button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
