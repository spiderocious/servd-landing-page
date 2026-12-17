import { cycles, plans, priceFor, type Cycle } from "@/lib/plans";
import { site } from "@/lib/site";

const id = (hash: string) => `${site.url}/#${hash}`;

/** Only states facts that are visible on the page: no ratings, reviews or customer claims. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": id("organization"),
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/icon/512`, width: 512, height: 512 },
      description: site.description,
      address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
      areaServed: { "@type": "Country", name: "Nigeria" },
    },
    {
      "@type": "WebSite",
      "@id": id("website"),
      name: site.name,
      alternateName: site.domain,
      url: site.url,
      inLanguage: "en-NG",
      publisher: { "@id": id("organization") },
    },
    {
      "@type": "WebPage",
      "@id": id("webpage"),
      url: site.url,
      name: site.title,
      description: site.seoDescription,
      inLanguage: "en-NG",
      isPartOf: { "@id": id("website") },
      about: { "@id": id("software") },
      primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}/opengraph-image.jpg` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": id("software"),
      name: site.name,
      url: site.url,
      image: `${site.url}/opengraph-image.jpg`,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Restaurant management software",
      operatingSystem: "Web",
      description: site.description,
      publisher: { "@id": id("organization") },
      audience: { "@type": "BusinessAudience", audienceType: "Restaurants, bars, lounges, cafés and hotels" },
      featureList: [
        "QR table ordering",
        "Card and bank transfer payments from the table",
        "Kitchen screens with prep times and late alerts",
        "AI Snap menu: turn photos of a paper menu into a live menu",
        "Sales, payouts and VAT reports",
        "Staff roles and refund approvals",
        "Scheduled menus",
      ],
      offers: plans.map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.tagline,
        url: `${site.url}/#pricing`,
        price: p.annual,
        priceCurrency: "NGN",
        availability: "https://schema.org/InStock",
        priceSpecification: (Object.keys(cycles) as Cycle[]).map((c) => ({
          "@type": "UnitPriceSpecification",
          name: cycles[c].label,
          price: priceFor(p.annual, c),
          priceCurrency: "NGN",
          valueAddedTaxIncluded: false,
          billingDuration: cycles[c].months,
          unitCode: "MON",
        })),
      })),
    },
  ],
};
