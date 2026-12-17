import { ProductTabs } from "@/components/sections/product-tabs";

export function Product() {
  return (
    <section id="product" aria-labelledby="product-title" className="container-page section-gap">
      <h2 id="product-title" className="reveal text-section max-w-[620px]">
        One system for every part of service
      </h2>
      <p className="mt-[18px] max-w-[520px] text-[18px] leading-normal text-pretty text-ink-2">
        The front of house, the kitchen pass and the cash desk, in one place.
      </p>
      <ProductTabs />
    </section>
  );
}
