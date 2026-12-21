export const site = {
  name: "Servd",
  /** Canonical origin: every canonical, OG, sitemap and JSON-LD URL is built from this. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://getservd.io").replace(/\/$/, ""),
  domain: "getservd.io",
  /**
   * The guest ordering app's origin. A table QR prints `getservd.io/m/<code>`; the `/m/[code]` route
   * handler server-redirects it here as `<guestAppUrl>/<code>` — so the printed URL is as short as
   * possible, link previews resolve through the real redirect, and the guest app serves the menu at
   * the bare `/<code>`. Override with NEXT_PUBLIC_GUEST_APP_URL per environment.
   */
  guestAppUrl: (process.env.NEXT_PUBLIC_GUEST_APP_URL ?? "https://buy.getservd.io").replace(/\/$/, ""),
  /**
   * The Owner app's origin. The private `/login` handler redirects here; the Owner app then hands an
   * unauthenticated user to accounts (target=owner) and back. Override with NEXT_PUBLIC_OWNER_APP_URL.
   */
  ownerAppUrl: (process.env.NEXT_PUBLIC_OWNER_APP_URL ?? "https://owner.getservd.io").replace(/\/$/, ""),
  /** Search result title and description. Keep under ~60 and ~160 characters. */
  title: "Servd | QR ordering and restaurant software in Nigeria",
  seoDescription:
    "Guests scan, order and pay at the table. Tickets go straight to your kitchen and you see every sale. Built for restaurants in Nigeria. Free for 14 days.",
  /** Link preview (WhatsApp, iMessage, Slack, X, LinkedIn). Kept short so chat apps don't cut it off. */
  shareTitle: "Servd: Fuller tables. Faster bills.",
  shareDescription: "QR ordering, kitchen screens and payouts for restaurants. Try it free for 14 days.",
  description:
    "Servd lets guests scan, order and pay from their seat, sends every ticket straight to your kitchen and shows you exactly what lands in your account.",
  locale: "en_NG",
  trialDays: 14,
  ctaLabel: "Start free trial",
} as const;
