export type Cycle = "monthly" | "quarterly" | "annually";

/** Annual price = 10 × monthly, which is the "2 months free". */
export const plans = [
  {
    name: "Starter plan",
    annual: 100_000,
    tagline: "For a single small restaurant",
    features: ["1 kitchen access", "2 waiter accounts", "QR ordering and payments", "Basic reports", "AI Snap menu"],
    highlighted: false,
  },
  {
    name: "Pro plan",
    annual: 150_000,
    tagline: "For busy restaurants growing fast",
    features: ["2 kitchen access", "4 waiter accounts", "AI Snap menu", "Full reports and CSV export", "2 custom staff roles"],
    highlighted: false,
  },
  {
    name: "Business plan",
    annual: 250_000,
    tagline: "For large kitchens with several chefs",
    features: ["Unlimited kitchen access", "Unlimited waiter accounts", "Everything in Pro", "Unlimited custom staff roles", "Priority support"],
    highlighted: true,
  },
];

export const cycles: Record<Cycle, { label: string; period: string; months: number }> = {
  monthly: { label: "Monthly", period: "/ month", months: 1 },
  quarterly: { label: "Quarterly", period: "/ quarter", months: 3 },
  annually: { label: "Annually", period: "/ year", months: 12 },
};

export const priceFor = (annual: number, cycle: Cycle) =>
  cycle === "annually" ? annual : (annual / 10) * cycles[cycle].months;

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
