import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { DemoDialog } from "@/components/demo/demo-dialog";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${site.name}`,
  },
  description: site.seoDescription,
  applicationName: site.name,
  keywords: [
    "QR code ordering Nigeria",
    "restaurant software Nigeria",
    "restaurant management system Lagos",
    "restaurant POS Nigeria",
    "QR code menu",
    "digital menu for restaurants",
    "kitchen display system",
    "table ordering system",
    "bar and lounge ordering system",
    "hotel restaurant ordering",
    "restaurant payments",
    "restaurant VAT report",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "business",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.shareTitle,
    description: site.shareDescription,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: site.shareTitle,
    description: site.shareDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  appleWebApp: { title: site.name },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={GeistSans.variable}>
      <body className="min-h-dvh bg-panel text-ink antialiased" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-[15px] focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <DemoDialog />
      </body>
    </html>
  );
}
