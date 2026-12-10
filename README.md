# Servd — landing page

Next.js 16 (App Router, Turbopack, Cache Components) · Tailwind CSS v4 · Motion · GSAP (ScrollTrigger) · Geist.

Built from the Figma file **Servd · Landing page** (`WmHTEKMnMVTmju1CQjJc8c`, frame `4:2`, 1440 wide).

```bash
pnpm dev     # http://localhost:3000
pnpm build && pnpm start
pnpm lint
```

Set `NEXT_PUBLIC_SITE_URL` in production so canonical, OG and sitemap URLs resolve (defaults to `https://servd.ng`).

## Structure

- `src/app/globals.css` — design tokens mirrored from Figma variables (colours, type scale, gradients). Light mode only.
- `src/app/layout.tsx` — metadata (OG, Twitter, robots, canonical), viewport, font.
- `src/app/{opengraph-image,icon,apple-icon}.tsx`, `robots.ts`, `sitemap.ts`, `manifest.ts` — generated SEO assets.
- `src/app/page.tsx` — section order + JSON-LD (Organization, SoftwareApplication with plan offers).
- `src/components/sections/*` — one file per Figma section, in page order.
- `src/components/ui/*` — Button, Reveal (Motion in-view), SectionTitle, FeatureIcon.
- `public/` — SVG assets exported from Figma (`brand/`, `icons/`, `illustrations/`, `scenes/`).

## Responsive approach

Desktop (≥1280) matches the Figma frame; section heights match it to the pixel at 1440.
Display type is fluid (`clamp`) and reaches the Figma size at ≥1200px. Two-column splits
(Features, How it works) switch to their desktop layout at `xl`; bento grids stack below `lg`;
How it works becomes a snap carousel on phones; Kitchen types is a bleed-right snap carousel
at every size.

## Motion

- Motion: hero entrance, in-view reveals, chart/bar growth, ticket/receipt/card entrances,
  pricing pill + price roll, mobile menu and nav dropdowns.
- GSAP ScrollTrigger: dashboard tilt-to-flat, statement word-by-word ink, phone parallax,
  kitchen tickets dropping onto the rail, step phones staggering in, final-CTA gradient drift.
- All of it respects `prefers-reduced-motion`.

## Content to replace before launch

- Restaurants strip: placeholder names (the Figma caption says to swap in launch partners).
- Sign-in/sign-up/setup links point to `/sign-in`, `/sign-up`, `/book-setup`; footer company and legal pages are not built.
