import type { ReactNode } from "react";

export const kitchenTypes: { id: string; title: string; body: string; icon: ReactNode }[] = [
  {
    id: "fine-dining",
    title: "Fine dining",
    body: "Courses, add-ons and service charge on every bill",
    icon: <path d="M2.5 15h15M4 15a6 6 0 0 1 12 0M10 9V7M8.5 7h3" />,
  },
  {
    id: "bars-and-lounges",
    title: "Bars and lounges",
    body: "Tabs that guests settle from their phone",
    icon: <path d="M4.5 3h11L10 10zM10 10v7M7 17h6" />,
  },
  {
    id: "hotels",
    title: "Hotels",
    body: "Room service and the restaurant on one menu",
    icon: (
      <>
        <path d="M2 5v11M2 12h16v4M18 12v-1.5A2.5 2.5 0 0 0 15.5 8H9v4" />
        <circle cx="5.5" cy="9.5" r="1.5" />
      </>
    ),
  },
  {
    id: "cafes",
    title: "Cafés",
    body: "Fast reorders for the morning rush",
    icon: <path d="M3 7.5h11V12a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM14 8.5h1.5a2 2 0 0 1 0 4H14M6.5 3v2.5M10 3v2.5" />,
  },
  {
    id: "food-courts",
    title: "Food courts",
    body: "Every stall behind one table code",
    icon: <path d="M3 8l1.5-4h11L17 8M3 8v8h14V8M3 8h14M8 16v-4h4v4" />,
  },
];

/**
 * From 1000px the five cards share one row. Titles are 19px there (the design's 21px wraps "Bars and lounges",
 * which stretches every card), easing down toward 16px at 1000px where the cards are narrowest.
 */
export function KitchenTypes() {
  return (
    <div className="section-gap">
      <section id="who" aria-labelledby="who-title" className="bg-charcoal text-[#f7f7f4]">
        <div className="container-page py-[clamp(60px,8vw,112px)]">
          <h2 id="who-title" className="reveal text-section max-w-[620px]">
            Made for every kind of kitchen
          </h2>
          <p className="mt-[18px] max-w-[520px] text-[18px] leading-normal text-pretty text-on-dark">
            From a quiet dining room to a busy food court, Servd fits the way you already serve.
          </p>
          <ul className="mt-[clamp(28px,4vw,48px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-4 max-[699px]:gap-2.5 min-[700px]:max-[999px]:grid-cols-6 min-[1000px]:grid-cols-5">
            {kitchenTypes.map((k, i) => (
              <li
                key={k.id}
                id={k.id}
                className={`box-border flex min-h-[220px] flex-col gap-2.5 rounded-3xl bg-charcoal-2 p-6 min-[1000px]:max-[1180px]:p-5 max-[699px]:grid max-[699px]:min-h-0 max-[699px]:grid-cols-[28px_minmax(0,1fr)] max-[699px]:gap-x-4 max-[699px]:gap-y-[3px] max-[699px]:rounded-[18px] max-[699px]:px-5 max-[699px]:py-[18px] ${
                  i < 3 ? "min-[700px]:max-[999px]:col-span-2 min-[700px]:max-[999px]:min-h-[200px]" : "min-[700px]:max-[999px]:col-span-3 min-[700px]:max-[999px]:min-h-[170px]"
                }`}
              >
                <svg
                  aria-hidden
                  width="28"
                  height="28"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="#ff5a1f"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mb-auto max-[699px]:row-span-2 max-[699px]:mt-0.5 max-[699px]:mb-0"
                >
                  {k.icon}
                </svg>
                <h3 className="mt-6 text-[21px] font-medium tracking-[-0.02em] max-[699px]:m-0 max-[699px]:text-[18px] min-[1000px]:text-[clamp(16px,1.65vw,19px)]">{k.title}</h3>
                <p className="text-[15px] leading-normal text-pretty text-on-dark min-[1000px]:min-h-[4.5em] max-[699px]:min-h-0">{k.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
