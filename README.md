# Servd — landing page

Next.js 16 (App Router, Turbopack, Cache Components) · Tailwind CSS v4 · Motion · GSAP (ScrollTrigger) · Geist.

First built from the Figma file **Servd · Landing page** (`WmHTEKMnMVTmju1CQjJc8c`, frame `4:2`, 1440 wide), then
updated to the designer's [newer web version](https://claude.ai/artifact/1PeBVR5HSkzV5HjTR39SRy). Where they differ, the web version wins;
the Figma frame still shows old prices.

```bash
pnpm dev     # http://localhost:3000
pnpm build && pnpm start
pnpm lint
```

Set `NEXT_PUBLIC_SITE_URL` in production so canonical, OG and sitemap URLs resolve (defaults to `https://getservd.io`). Set
`GOOGLE_SITE_VERIFICATION` to verify the site in Google Search Console.

## Structure

- `src/app/globals.css` — design tokens mirrored from Figma variables (colours, type scale, gradients). Light mode only.
- `src/app/layout.tsx` — metadata (OG, Twitter, robots, canonical), viewport, font.
- `src/app/{opengraph-image,icon,apple-icon}.tsx`, `robots.ts`, `sitemap.ts`, `manifest.ts` — generated SEO assets.
- `src/app/page.tsx` — section order.
- `src/app/llms.txt/` — plain-text summary for AI assistants.
- `src/lib/site.ts` — domain, search and link-preview text, trial length, main button label.
- `src/lib/plans.ts` — prices and plan features. The pricing section, JSON-LD and llms.txt all read from it.
- `src/lib/structured-data.ts` — JSON-LD (Organization, WebSite, WebPage, SoftwareApplication with offers).
- `src/components/sections/*` — one file per Figma section, in page order.
- `src/components/ui/*` — Button, Reveal (Motion in-view), SectionTitle, FeatureIcon.
- `public/` — SVG assets exported from Figma (`brand/`, `icons/`, `illustrations/`, `scenes/`).

## Responsive approach

Desktop (≥1280) matches the Figma frame; the updated sections (How it works, pricing) follow the web version.
Display type is fluid (`clamp`) and reaches the Figma size at ≥1200px. Two-column splits
(Features) switch to their desktop layout at `xl`; bento grids stack below `lg`;
How it works pins one phone beside the scrolling steps from `lg`, and is a snap carousel on phones; Kitchen types is a bleed-right snap carousel
at every size.

## Motion

- Motion: hero entrance, in-view reveals, chart/bar growth, ticket/receipt/card entrances,
  pricing pill + price roll, mobile menu and nav dropdowns.
- GSAP ScrollTrigger: dashboard tilt-to-flat, statement word-by-word ink, phone parallax,
  kitchen tickets dropping onto the rail, final-CTA gradient drift.
- All of it respects `prefers-reduced-motion`.

## Content to replace before launch

- Quick service is hidden, not deleted: remove `hidden` in `kitchen-types.tsx` and add the footer link back.
- Footer company and legal pages (`/about`, `/careers`, `/contact`, `/privacy`, `/terms`, `/cookies`) are not built.

## Demo booking popup

Every main button opens `components/demo/demo-dialog.tsx` (call `openDemo({ plan })` to open it from elsewhere).
Options, validation, payload and submission live in `lib/demo-request.ts`; the API contract is in `docs/demo-request-api.md`.

- Set `NEXT_PUBLIC_DEMO_REQUEST_URL` to the backend host (no path) at build time to send bookings. Without it, the live site shows an error instead of a false confirmation.
- `pnpm dev` uses a mock when no URL is set. For local production builds, set `NEXT_PUBLIC_DEMO_REQUEST_MOCK=true` in `.env.local`.
