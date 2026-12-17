import { site } from "@/lib/site";

/**
 * The design's eight questions, plus five that keep what the earlier page said about payments, tax,
 * counter service, sold-out dishes and setup, so that text stays on the page for visitors and search engines.
 */
export const faqs = [
  { q: "Do guests need to download an app?", a: "No. Scanning the code opens your menu in their phone’s browser." },
  {
    q: "Where does the money go?",
    a: "Guests pay by card or transfer, and payouts reach your account the next day. Sunday’s sales arrive on Monday. You can see how gross sales become your payout, fee by fee.",
  },
  { q: "Do I need to buy new hardware?", a: "No. Guests use their own phones, and there is nothing new to buy to get started." },
  {
    q: "What happens if a dish runs late?",
    a: "Servd pauses the timer and asks the kitchen to add more time or mark the order ready. The guest’s screen updates too.",
  },
  { q: "Can the menu match my restaurant?", a: "Yes. You choose the colours guests see and customise the QR code for each table." },
  { q: "Can I change plans later?", a: "Yes. Upgrade any time and you only pay the difference." },
  {
    q: "Who can issue refunds?",
    a: "You choose. Refunds can need a manager’s approval, so nothing leaves the till without a record. The owner account manages billing and staff, and everyone else sees only what their role needs.",
  },
  { q: "Can someone set it up for me?", a: "Yes. Our team can load your menus, staff roles and kitchen screens with you." },
  {
    q: "Is VAT on the receipt?",
    a: "Yes. Guests see the final price with VAT and service charge before they pay. Print your TIN and tax numbers on receipts, round to the nearest naira and download a VAT report ready to file.",
  },
  {
    q: "Does it work for counter service too?",
    a: "Yes. Counter orders and table orders land in the same kitchen queue, in the order they were placed.",
  },
  {
    q: "Can I pause a table or mark a dish sold out?",
    a: "Yes. Pause any table in a tap. Sizes, add-ons and sold-out dishes update on every guest’s menu straight away.",
  },
  {
    q: "Can I see every sale?",
    a: "Yes. Every paid order is listed newest first, with its receipt one tap away. Search by order number or table.",
  },
  {
    q: "How quickly can we start?",
    a: `Most places start the same evening: photograph your paper menu, check what AI Snap found, print your table codes and take your first order. Every plan starts with a ${site.trialDays}-day free trial.`,
  },
];

export function Faq() {
  return (
    <section
      id="questions"
      aria-labelledby="questions-title"
      className="container-page flex flex-wrap gap-x-[72px] gap-y-8 py-[clamp(64px,9vw,136px)]"
    >
      <div className="reveal max-w-[340px] flex-[1_1_260px]">
        <div className="flex items-center gap-2 text-[14px] leading-5 text-ink-2">
          <span aria-hidden className="h-3 w-2 bg-accent" />
          Common questions
        </div>
        <h2 id="questions-title" className="mt-4 text-section">
          Questions, answered
        </h2>
      </div>
      <div className="min-w-0 flex-[2_1_460px] border-t border-line">
        {faqs.map((f) => (
          <details key={f.q} className="faq border-b border-line">
            <summary className="flex min-h-[76px] cursor-pointer items-center justify-between gap-6 py-3 text-[18px] font-medium">
              {f.q}
              <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#565b68" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="flex-none">
                <path d="M4 7l5 5 5-5" />
              </svg>
            </summary>
            <p className="pr-10 pb-[26px] text-[16px] leading-[1.6] text-ink-2">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
