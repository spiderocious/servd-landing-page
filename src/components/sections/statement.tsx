"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const lead =
  "Servd is the front of house, the kitchen pass and the cash desk in one place. Guests order when they are ready";
const tail =
  ", your kitchen cooks in the right order, and you always know what is coming to your account.";

/**
 * "Statement" — the Figma frame shows the lead in ink and the tail in
 * #d6d5d2. On scroll, each word inks in from grey, so the frame's state is
 * one moment of the animation. Without JS / with reduced motion, the static
 * Figma colouring is shown.
 */
export function Statement() {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const words = gsap.utils.toArray<HTMLElement>("[data-word]", root.current);
        gsap.fromTo(
          words,
          { color: "#d6d5d2" },
          {
            color: "#1f1d1a",
            ease: "none",
            stagger: 0.5,
            scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom 45%", scrub: 0.4 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const split = (text: string, ghost: boolean) =>
    text.split(/(\s+)/).map((w, i) =>
      /^\s+$/.test(w) ? (
        w
      ) : (
        <span key={`${ghost}-${i}`} data-word className={ghost ? "text-ghost" : "text-ink"}>
          {w}
        </span>
      ),
    );

  return (
    <section aria-label="What Servd is" className="container-page py-24 sm:py-32 lg:py-[140px]">
      <p ref={root} className="max-w-[1100px] text-statement font-medium">
        {split(lead, false)}
        {split(tail, true)}
      </p>
    </section>
  );
}
