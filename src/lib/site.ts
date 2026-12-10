export const site = {
  name: "Servd",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://servd.ng",
  title: "Servd — QR ordering, kitchen screens and payouts for restaurants",
  shortTitle: "Fuller tables. Faster bills.",
  description:
    "Servd lets guests scan, order and pay from their seat, sends every ticket straight to your kitchen and shows you exactly what lands in your account.",
  locale: "en_NG",
  signInUrl: "/sign-in",
  signUpUrl: "/sign-up",
} as const;
