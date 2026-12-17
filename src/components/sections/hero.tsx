import Image from "next/image";
import heroPhoto from "@/assets/hero.jpg";
import { DemoButton } from "@/components/demo/demo-button";
import { HeroDemo } from "@/components/sections/hero-demo";

export const pill =
  "lift-btn inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-[22px] text-[16px] font-medium";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-[calc(80px+clamp(48px,5.5vw,80px))]">
      <div className="container-page flex flex-col items-center text-center">
        <h1 id="hero-title" className="rise text-[clamp(50px,7.2vw,104px)] leading-[0.96] font-medium tracking-[-0.06em]">
          Fuller tables.
          <br />
          Faster bills.
        </h1>
        <p className="rise d1 mt-7 max-w-[540px] text-[19px] leading-normal text-balance text-ink-2">
          Guests scan, order and pay from their seat. Your kitchen gets every order, and you see exactly what lands in your account.
        </p>
        <div className="rise d2 mt-8 flex flex-wrap justify-center gap-3">
          <DemoButton className={`${pill} bg-brand text-white`}>Book a demo</DemoButton>
          <a href="#how" className={`${pill} border border-[#dcdfe8] bg-white text-ink`}>
            See how it works
          </a>
        </div>
      </div>

      <div className="mx-auto mt-[clamp(44px,4.5vw,64px)] max-w-[1360px] px-[clamp(12px,2.8vw,40px)]">
        <div className="rise d3 relative overflow-hidden rounded-[32px] bg-[#2a1a10]">
          <Image
            src={heroPhoto}
            alt="A busy restaurant dining room in the evening"
            fill
            preload
            fetchPriority="high"
            placeholder="blur"
            sizes="(min-width: 1360px) 1360px, 100vw"
            className="ken-burns object-cover object-[30%_40%]"
          />
          <div aria-hidden className="absolute inset-0 bg-[rgb(26_15_8/0.34)]" />
          <HeroDemo />
        </div>
      </div>

      <p className="container-page mt-7 text-center text-[16px] leading-normal text-balance text-ink-2 max-[699px]:hidden">
        For fine dining, bars and lounges, hotels, cafés and food courts
      </p>
    </section>
  );
}
