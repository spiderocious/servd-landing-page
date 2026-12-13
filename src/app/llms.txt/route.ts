import { cycles, naira, plans, priceFor } from "@/lib/plans";
import { site } from "@/lib/site";

/** Plain-text summary for AI assistants. Built from the same plan data as the page. */
export function GET() {
  const body = `# ${site.name}

> ${site.description}

${site.name} is restaurant software for restaurants, bars, lounges, cafés and hotels in Nigeria. Every plan starts with a ${site.trialDays}-day free trial.

## What it does

- QR table ordering: guests scan a code at the table, order and pay by card or bank transfer.
- Kitchen screens: tickets arrive in order, with prep times and late alerts.
- AI Snap menu: turns photos of a paper menu into a live digital menu.
- Sales and payouts: gross sales, fees, VAT and next payout in one place.
- Staff roles, refund approvals and scheduled menus.

## Pricing (naira, excluding VAT)

${plans
  .map(
    (p) =>
      `- ${p.name}: ${naira(p.annual)} ${cycles.annually.period}, ${naira(priceFor(p.annual, "quarterly"))} ${cycles.quarterly.period} or ${naira(priceFor(p.annual, "monthly"))} ${cycles.monthly.period}. ${p.tagline}. Includes: ${p.features.join(", ")}.`,
  )
  .join("\n")}

## Links

- [Home](${site.url})
- [How it works](${site.url}/#how-it-works)
- [Pricing](${site.url}/#pricing)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
