"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FinalCta() {
  const card = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The gradient drifts as the card scrolls through the viewport.
        gsap.fromTo(
          card.current,
          { backgroundPosition: "0% 0%" },
          {
            backgroundPosition: "100% 100%",
            ease: "none",
            scrollTrigger: { trigger: card.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.from(card.current, {
          scale: 0.94,
          borderRadius: 56,
          ease: "power2.out",
          scrollTrigger: { trigger: card.current, start: "top 95%", end: "top 45%", scrub: 0.6 },
        });
      });
      return () => mm.revert();
    },
    { scope: card },
  );

  return (
    <section aria-labelledby="cta-title" className="container-page pb-20 sm:pb-24 lg:pb-[110px]">
      <div
        ref={card}
        className="flex flex-col items-center gap-[22px] overflow-hidden rounded-[24px] px-6 py-20 text-center sm:py-24 lg:rounded-[32px] lg:py-[110px]"
        style={{
          backgroundImage: "linear-gradient(154.79deg, #f5f7ff 12.59%, #ccdbfc 39.26%, #6b8ff2 66.67%)",
          backgroundSize: "115% 115%",
          backgroundPosition: "0% 0%",
        }}
      >
        <h2 id="cta-title" className="text-h2 font-medium text-balance text-brand-deep">
          Your next service <br className="hidden sm:block" />
          could run itself
        </h2>
        <p className="max-w-[560px] text-body-lg text-brand-deep text-balance">
          Set up in an evening, free for the first {site.trialDays} days, no new hardware to buy.
        </p>
        <Button href={site.signUpUrl} variant="deep" arrow>
          {site.ctaLabel}
        </Button>
      </div>
    </section>
  );
}
