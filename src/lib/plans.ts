export type Cycle = "monthly" | "quarterly" | "annually";

/** Annual price = 10 × monthly, which is the "2 months free". */
export const plans = [
  {
    name: "Starter",
    annual: 100_000,
    tagline: "For a single small restaurant",
    features: ["1 kitchen access", "2 waiter accounts", "QR ordering and payments", "Basic reports", "AI Snap menu"],
    highlighted: false,
  },
  {
    name: "Pro",
    annual: 150_000,
    tagline: "For busy restaurants growing fast",
    features: ["2 kitchen access", "4 waiter accounts", "AI Snap menu", "Full reports and CSV export", "2 custom staff roles"],
    highlighted: true,
    /** Banner above the highlighted plan. */
    banner: "Full reports and custom staff roles",
  },
  {
    name: "Business",
    annual: 250_000,
    tagline: "For large kitchens with several chefs",
    features: ["Everything in Pro", "Unlimited kitchen access", "Unlimited waiter accounts", "Unlimited custom staff roles", "Priority support"],
    highlighted: false,
  },
];

export const cycles: Record<Cycle, { label: string; period: string; months: number }> = {
  monthly: { label: "Monthly", period: "per month", months: 1 },
  quarterly: { label: "Quarterly", period: "per quarter", months: 3 },
  annually: { label: "Annually", period: "per year", months: 12 },
};

export const priceFor = (annual: number, cycle: Cycle) =>
  cycle === "annually" ? annual : (annual / 10) * cycles[cycle].months;

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
