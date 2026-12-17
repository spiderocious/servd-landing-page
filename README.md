# Servd — landing page

Next.js 16 (App Router, Turbopack, Cache Components) · Tailwind CSS v4 · Geist. Animation is plain CSS.

Built from the designer's canvas [Servd landing page](https://claude.ai/artifact/7SBnUff4X5GosW95JUh1Ms), board "Landing page, simpler"
(1440), with its tablet (820) and phone (390) boards. Earlier versions came from the Figma file `WmHTEKMnMVTmju1CQjJc8c` and an older artifact.

```bash
pnpm dev     # http://localhost:3000
pnpm build && pnpm start
pnpm lint
```

Set `NEXT_PUBLIC_SITE_URL` in production so canonical, OG and sitemap URLs resolve (defaults to `https://getservd.io`). Set
`GOOGLE_SITE_VERIFICATION` to verify the site in Google Search Console.

## Structure

- `src/app/globals.css` — colour tokens, shared utilities, entrance and scroll-reveal animations, popup styles. Light mode only.
- `src/app/scenes.css` — the three looping "How it works" phone scenes.
- `src/app/layout.tsx` — metadata (OG, Twitter, robots, canonical), viewport, font, booking popup.
- `src/app/opengraph-image.jpg` (link preview: a picture of the hero, swap in the designer’s image when it arrives), `{icon,apple-icon}.tsx`, `robots.ts`, `sitemap.ts`, `manifest.ts` — SEO assets.
- `src/app/page.tsx` — section order: hero, how it works, kinds of kitchen, product, pricing, questions.
- `src/app/llms.txt/` — plain-text summary for AI assistants.
- `src/lib/site.ts` — domain, search and link-preview text, trial length, main button label.
- `src/lib/plans.ts` — prices and plan features. The pricing section, JSON-LD and llms.txt all read from it.
- `src/lib/structured-data.ts` — JSON-LD (Organization, WebSite, WebPage, SoftwareApplication with offers).
- `src/components/sections/*` — one file per section. `hero-demo.tsx` is the working order demo, `product-tabs.tsx` the feature tabs.
- `src/assets/hero.jpg` — hero photo.
- `public/` — logo files, dish drawings and the QR code used in the scenes, email images.

## Text kept from the earlier page

The new design drops several sections. What they said about payments, VAT and receipts, counter service, sold-out dishes,
every sale on record and setup now sits in the Questions section (`faq.tsx`) and the product tab text, so it stays visible
to visitors and search engines. Search titles, descriptions, share previews and JSON-LD are unchanged.

## Responsive approach

Breakpoints follow the design: 1000px (three columns), 700px (tablet layouts), 760px (menu button, single-column popup),
480px (popup docks to the bottom) and 360px (smallest phones).

## Motion

CSS only: hero entrance and photo zoom, scroll reveals (where `animation-timeline: view()` is supported), the How it works
scenes, the live dot, ticket landing, the footer dot-grid scenes (`footer-art.css`, art in `footer-scenes.ts`) and the popup. All of it respects `prefers-reduced-motion`.
The product tabs move on every 5 seconds until someone picks one, pause on hover or focus, and don't move with reduced motion.

## Content to replace before launch

- Nothing at the moment. The footer has no legal pages; add them there if they are built.

## Demo booking popup

Every "Book a demo" and "Start free trial" button opens `components/demo/demo-dialog.tsx` (call `openDemo()` to open it from elsewhere).
Two steps: day and time, then details. Options, validation, payload and submission live in `lib/demo-request.ts`.
It sends the v2 body to `POST /api/v1/demo-requests` and greys out booked times using `GET /api/v1/demo-requests/availability?date=…`.
The backend's contract is `docs/demo-request-v2-backend-ready.md`.

- Set `NEXT_PUBLIC_DEMO_REQUEST_URL` to the backend host (no path) at build time to send bookings. Without it, the live site shows an error instead of a false confirmation.
- `pnpm dev` uses a mock when no URL is set. For local production builds, set `NEXT_PUBLIC_DEMO_REQUEST_MOCK=true` in `.env.local`.
