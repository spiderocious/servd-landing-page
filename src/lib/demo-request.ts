import { plans } from "@/lib/plans";
import { site } from "@/lib/site";

/**
 * "Book a free Servd demo": options, payload and submission.
 * The payload contract for the backend is written up in docs/demo-request-api.md. Keep both in step.
 */

type Option = { value: string; label: string };

export const restaurantTypes: Option[] = [
  { value: "fine_dining", label: "Fine dining" },
  { value: "bar_or_lounge", label: "Bar or lounge" },
  { value: "hotel", label: "Hotel" },
  { value: "cafe", label: "Café" },
  { value: "food_court", label: "Food court" },
  { value: "other", label: "Other" },
];

export const tableCounts: Option[] = [
  { value: "1-10", label: "1 to 10" },
  { value: "11-25", label: "11 to 25" },
  { value: "26-50", label: "26 to 50" },
  { value: "51+", label: "More than 50" },
];

export const locationCounts: Option[] = [
  { value: "1", label: "1" },
  { value: "2-3", label: "2 to 3" },
  { value: "4-10", label: "4 to 10" },
  { value: "11+", label: "More than 10" },
];

/** "Starter plan" → "starter" */
export const planId = (name: string) => name.split(" ")[0].toLowerCase();

export const planOptions: Option[] = plans.map((p) => ({ value: planId(p.name), label: p.name }));

export const timeSlots: Option[] = [
  { value: "10:00", label: "10:00 am" },
  { value: "11:30", label: "11:30 am" },
  { value: "13:00", label: "1:00 pm" },
  { value: "14:30", label: "2:30 pm" },
  { value: "16:00", label: "4:00 pm" },
];

export const meetingModes: Option[] = [
  { value: "video_call", label: "Video call" },
  { value: "phone_call", label: "Phone call" },
  { value: "in_person", label: "In person (Lagos)" },
];

export const labelOf = (options: Option[], value: string) => options.find((o) => o.value === value)?.label ?? "";

export type DemoValues = {
  name: string;
  restaurant: string;
  email: string;
  phone: string;
  type: string;
  tables: string;
  locations: string;
  plan: string;
  date: string;
  time: string;
  mode: string;
};

export const emptyValues: DemoValues = {
  name: "",
  restaurant: "",
  email: "",
  phone: "",
  type: "",
  tables: "",
  locations: "1",
  plan: "",
  date: "",
  time: "",
  mode: "video_call",
};

export type DemoErrors = Partial<Record<keyof DemoValues, string>>;

/** What each step needs before moving on. */
export function validateStep(step: number, v: DemoValues): DemoErrors {
  const e: DemoErrors = {};
  if (step === 0) {
    if (!v.name.trim()) e.name = "Tell us your name.";
    if (!v.restaurant.trim()) e.restaurant = "Add your restaurant's name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter a valid email address.";
    if (v.phone.trim() && v.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number, or leave it empty.";
  }
  if (step === 1 && !v.type) e.type = "Pick the one closest to yours.";
  if (step === 2) {
    if (!v.date) e.date = "Choose a day.";
    if (!v.time) e.time = "Choose a time.";
  }
  return e;
}

/* Dates are plain "YYYY-MM-DD" strings in Lagos time, so a visitor's own time zone never shifts the day. */

export const TIME_ZONE = "Africa/Lagos";
export const BOOKING_WINDOW_DAYS = 60;

export const toIso = (d: Date) => d.toISOString().slice(0, 10);
export const fromIso = (iso: string) => new Date(`${iso}T00:00:00Z`);
export const addDays = (iso: string, days: number) => {
  const d = fromIso(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return toIso(d);
};
/** Lagos is UTC+1 all year, with no daylight saving. */
export const todayInLagos = () => toIso(new Date(Date.now() + 60 * 60 * 1000));

/** From tomorrow, up to 60 days ahead, never on a Sunday. */
export const isBookable = (iso: string, today: string) =>
  iso > today && iso <= addDays(today, BOOKING_WINDOW_DAYS) && fromIso(iso).getUTCDay() !== 0;

export const longDate = (iso: string) =>
  fromIso(iso).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

export type DemoRequestPayload = {
  requestId: string;
  source: "landing-page";
  contact: { name: string; email: string; phone: string | null };
  restaurant: { name: string; type: string; tables: string | null; locations: string };
  plan: string | null;
  meeting: { mode: string; date: string; time: string; timezone: string; startsAt: string };
};

/** Same id on every retry of one booking, so the backend can ignore duplicates. */
export const newRequestId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

export function toPayload(v: DemoValues, requestId: string): DemoRequestPayload {
  return {
    requestId,
    source: "landing-page",
    contact: { name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim() || null },
    restaurant: { name: v.restaurant.trim(), type: v.type, tables: v.tables || null, locations: v.locations },
    plan: v.plan || null,
    meeting: {
      mode: v.mode,
      date: v.date,
      time: v.time,
      timezone: TIME_ZONE,
      startsAt: `${v.date}T${v.time}:00+01:00`,
    },
  };
}

export type SubmitResult =
  | { status: "ok" | "slot_taken" | "rate_limited" | "failed" }
  | { status: "invalid"; errors: DemoErrors };

/** Backend field path → form field, and what to tell the visitor. The backend's own wording is too terse to show. */
const serverFields: Record<string, [keyof DemoValues, string]> = {
  "contact.name": ["name", "Check your name."],
  "contact.email": ["email", "Enter a valid email address."],
  "contact.phone": ["phone", "Enter a valid phone number, or leave it empty."],
  "restaurant.name": ["restaurant", "Check your restaurant's name."],
  "restaurant.type": ["type", "Pick the one closest to yours."],
  "meeting.date": ["date", "That day is no longer available. Choose another."],
  "meeting.time": ["time", "Choose a time."],
};

const stepFields: (keyof DemoValues)[][] = [
  ["name", "restaurant", "email", "phone"],
  ["type", "tables", "locations", "plan"],
  ["date", "time", "mode"],
];

/** First step that holds a field with an error. */
export const stepWithError = (errors: DemoErrors) => stepFields.findIndex((keys) => keys.some((k) => errors[k]));

async function readInvalid(res: Response): Promise<SubmitResult> {
  const body: { fields?: Record<string, string> } | null = await res.json().catch(() => null);
  const errors: DemoErrors = {};
  for (const path of Object.keys(body?.fields ?? {})) {
    const known = serverFields[path];
    if (known) errors[known[0]] = known[1];
  }
  return Object.keys(errors).length ? { status: "invalid", errors } : { status: "failed" };
}

/** Backend host, e.g. https://api.example.com. The route is added here. */
const backend = process.env.NEXT_PUBLIC_DEMO_REQUEST_URL;
const ROUTE = "/api/v1/demo-requests";
const useMock =
  !backend && (process.env.NEXT_PUBLIC_DEMO_REQUEST_MOCK === "true" || process.env.NODE_ENV === "development");

/** Mock backend. Use fail@…, taken@… or busy@… as the email to see the error states. */
async function mockSubmit(payload: DemoRequestPayload): Promise<SubmitResult> {
  await new Promise((r) => setTimeout(r, 900));
  console.info(`[${site.name} demo request, mock]`, JSON.stringify(payload, null, 2));
  if (payload.contact.email.startsWith("fail@")) return { status: "failed" };
  if (payload.contact.email.startsWith("taken@")) return { status: "slot_taken" };
  if (payload.contact.email.startsWith("busy@")) return { status: "rate_limited" };
  return { status: "ok" };
}

export async function submitDemoRequest(payload: DemoRequestPayload): Promise<SubmitResult> {
  if (useMock) return mockSubmit(payload);
  if (!backend) {
    // Never tell a visitor they are booked when nothing was sent.
    console.error("NEXT_PUBLIC_DEMO_REQUEST_URL is not set, so demo requests cannot be sent.");
    return { status: "failed" };
  }
  try {
    const res = await fetch(new URL(ROUTE, backend), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });
    if (res.ok) return { status: "ok" };
    if (res.status === 409) return { status: "slot_taken" };
    if (res.status === 429) return { status: "rate_limited" };
    if (res.status === 422) return await readInvalid(res);
    return { status: "failed" };
  } catch {
    return { status: "failed" };
  }
}
