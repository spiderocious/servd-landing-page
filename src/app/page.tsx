import { Features } from "@/components/sections/features";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { GetStarted } from "@/components/sections/get-started";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { KitchenTypes } from "@/components/sections/kitchen-types";
import { MoneyBento } from "@/components/sections/money-bento";
import { Nav } from "@/components/sections/nav";
import { Pricing } from "@/components/sections/pricing";
import { ProductGrid } from "@/components/sections/product-grid";
import { ProductPreview } from "@/components/sections/product-preview";
import { RestaurantsStrip } from "@/components/sections/restaurants-strip";
import { Security } from "@/components/sections/security";
import { Statement } from "@/components/sections/statement";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/servd-logo.svg`,
      address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
    },
    {
      "@type": "SoftwareApplication",
      name: site.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android",
      description: site.description,
      publisher: { "@id": `${site.url}/#organization` },
      offers: [
        { "@type": "Offer", name: "Starter plan", price: "60000", priceCurrency: "NGN" },
        { "@type": "Offer", name: "Pro plan", price: "112500", priceCurrency: "NGN" },
        { "@type": "Offer", name: "Business plan", price: "285000", priceCurrency: "NGN" },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <ProductPreview />
        <RestaurantsStrip />
        <Statement />
        <Features />
        <MoneyBento />
        <ProductGrid />
        <HowItWorks />
        <KitchenTypes />
        <Security />
        <Pricing />
        <GetStarted />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
