export const site = {
  name: "Servd",
  /** Canonical origin: every canonical, OG, sitemap and JSON-LD URL is built from this. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://getservd.io").replace(/\/$/, ""),
  domain: "getservd.io",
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
  signInUrl: "/sign-in",
  signUpUrl: "/sign-up",
  trialDays: 14,
  ctaLabel: "Start free trial",
} as const;
