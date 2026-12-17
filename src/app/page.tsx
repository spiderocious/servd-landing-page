import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { KitchenTypes } from "@/components/sections/kitchen-types";
import { Nav } from "@/components/sections/nav";
import { Pricing } from "@/components/sections/pricing";
import { Product } from "@/components/sections/product";
import { structuredData } from "@/lib/structured-data";

export default function Home() {
  return (
    <div id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <HowItWorks />
        <KitchenTypes />
        <Product />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
