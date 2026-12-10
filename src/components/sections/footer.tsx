import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: [
      { label: "QR ordering", href: "#features" },
      { label: "Kitchen screens", href: "#system" },
      { label: "AI Snap menu", href: "#get-started" },
      { label: "Sales and VAT", href: "#money" },
    ],
  },
  {
    title: "Restaurants",
    links: [
      { label: "Fine dining", href: "#restaurants" },
      { label: "Quick service", href: "#restaurants" },
      { label: "Bars and lounges", href: "#restaurants" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookies", href: "/cookies" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-14 pb-8 pt-16 lg:gap-16 lg:pt-24">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 lg:flex lg:gap-8">
          <div className="col-span-2 md:col-span-4 lg:w-[360px] lg:shrink-0">
            <Link href="/" aria-label="Servd home" className="inline-block">
              <Image src="/brand/servd-logo.svg" alt="Servd" width={104} height={24} className="h-6 w-[104px]" />
            </Link>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex min-w-0 flex-1 flex-col gap-2.5">
              <p className="text-body-sm text-muted">{col.title}</p>
              <span className="size-1" aria-hidden />
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-body text-ink transition-colors hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col gap-2 border-t border-line pt-6 text-caption text-muted sm:flex-row sm:justify-between">
          <p>© 2026 Servd. Lagos, Nigeria.</p>
          <p>Prices in naira. VAT applies where required.</p>
        </div>
      </div>
    </footer>
  );
}
