import { site } from "@/lib/site";

/**
 * "Book a demo": options, rules, payload and submission.
 * The backend contract is docs/demo-request-v2-backend-ready.md (it answers docs/demo-request-v2-handoff.md). Keep them in step.
 */

type Option = { value: string; label: string };

export const businessTypes: Option[] = [
  { value: "restaurant", label: "Restaurant" },
  { value: "fine_dining", label: "Fine dining" },
  { value: "bar_or_lounge", label: "Bar or lounge" },
  { value: "hotel", label: "Hotel" },
  { value: "cafe", label: "Café" },
  { value: "food_court", label: "Food court" },
  { value: "other", label: "Something else" },
];

export type MeetingMode = "phone_call" | "whatsapp" | "video_call" | "email";

export const meetingModes: { value: MeetingMode; label: string }[] = [
  { value: "phone_call", label: "Phone call" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "video_call", label: "Video call" },
  { value: "email", label: "Email" },
];

export const needsPhone = (mode: string) => mode === "phone_call" || mode === "whatsapp";

/** Country calling codes in the phone picker. In Benin and Côte d'Ivoire the leading 0 is part of the number. */
export const countries = [
  { code: "234", label: "Nigeria" },
  { code: "229", label: "Benin", keepZero: true },
  { code: "237", label: "Cameroon" },
  { code: "1", label: "Canada and US" },
  { code: "225", label: "Côte d’Ivoire", keepZero: true },
  { code: "20", label: "Egypt" },
  { code: "251", label: "Ethiopia" },
  { code: "233", label: "Ghana" },
  { code: "254", label: "Kenya" },
  { code: "250", label: "Rwanda" },
  { code: "221", label: "Senegal" },
  { code: "27", label: "South Africa" },
  { code: "255", label: "Tanzania" },
  { code: "228", label: "Togo" },
  { code: "256", label: "Uganda" },
  { code: "971", label: "United Arab Emirates" },
  { code: "44", label: "United Kingdom" },
];

/** On the hour, 9 am to 4 pm, Lagos time. */
export const timeSlots: Option[] = [9, 10, 11, 12, 13, 14, 15, 16].map((h) => ({
  value: `${String(h).padStart(2, "0")}:00`,
  label: h === 12 ? "12 noon" : h < 12 ? `${h} am` : `${h - 12} pm`,
}));

export const labelOf = (options: Option[], value: string) => options.find((o) => o.value === value)?.label ?? "";

/* Dates are plain "YYYY-MM-DD" strings in Lagos time, so a visitor's own time zone never shifts the day. */

export const TIME_ZONE = "Africa/Lagos";
export const BOOKING_WINDOW_DAYS = 180;
/** Day-month pairs that are never bookable. */
const CLOSED = ["12-25", "12-26", "01-01"];

export const toIso = (d: Date) => d.toISOString().slice(0, 10);
export const fromIso = (iso: string) => new Date(`${iso}T00:00:00Z`);
export const addDays = (iso: string, days: number) => {
  const d = fromIso(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return toIso(d);
};
/** Lagos is UTC+1 all year, with no daylight saving. */
export const todayInLagos = () => toIso(new Date(Date.now() + 60 * 60 * 1000));

/** Monday to Friday, from tomorrow up to 180 days ahead, and not on Christmas, Boxing Day or New Year's Day. */
export const isBookable = (iso: string, today: string) => {
  const weekday = fromIso(iso).getUTCDay();
  return iso > today && iso <= addDays(today, BOOKING_WINDOW_DAYS) && weekday !== 0 && weekday !== 6 && !CLOSED.includes(iso.slice(5));
};

export const firstBookable = (today: string) => {
  let d = addDays(today, 1);
  while (!isBookable(d, today)) d = addDays(d, 1);
  return d;
};
export const lastBookable = (today: string) => {
  let d = addDays(today, BOOKING_WINDOW_DAYS);
  while (!isBookable(d, today)) d = addDays(d, -1);
  return d;
};

const dateText = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  fromIso(iso)
    .toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" })
    .replace(",", "");
/** "Thursday 18 December" */
export const longDate = (iso: string) => dateText(iso, { weekday: "long", day: "numeric", month: "long" });
/** "Thu 18 Dec" */
export const shortDate = (iso: string) => dateText(iso, { weekday: "short", day: "numeric", month: "short" });

/* Phone numbers */

/**
 * Turns what was typed into the national number for the chosen country: drops spaces and dashes,
 * a repeated country code, and the leading 0 that Nigerians write locally.
 */
export function readPhone(code: string, typed: string) {
  const international = /^\s*(\+|00)/.test(typed);
  let digits = typed.replace(/\D/g, "");
  if (international) digits = digits.replace(/^00/, "");
  if (digits.startsWith(code) && (international || digits.length > 10)) digits = digits.slice(code.length);
  if (!countries.find((c) => c.code === code)?.keepZero) digits = digits.replace(/^0/, "");
  const ok = code === "234" ? digits.length === 10 : digits.length >= 7 && digits.length <= 12;
  return {
    ok,
    /** For the backend: "+2348030000000" */
    e164: `+${code}${digits}`,
    /** For people: "+234 803 000 0000" */
    pretty: `+${code} ${digits.replace(/^(\d{3})(\d{3})(\d+)$/, "$1 $2 $3")}`,
  };
}

/* The form */

export type DemoValues = {
  date: string;
  time: string;
  name: string;
  email: string;
  type: string;
  tables: string;
  locations: string;
  mode: MeetingMode;
  code: string;
  phone: string;
};

export const emptyValues: DemoValues = {
  date: "",
  time: "",
  name: "",
  email: "",
  type: "",
  tables: "",
  locations: "",
  mode: "phone_call",
  code: "234",
  phone: "",
};

export type DemoField = keyof DemoValues;
export type DemoErrors = Partial<Record<DemoField, string>>;

/** Step 0 is the day and time, step 1 the details. */
export const stepOf = (field: DemoField) => (field === "date" || field === "time" ? 0 : 1);

export const messages = {
  time: "Pick a time that suits you.",
  date: "That day is no longer available. Pick another.",
  name: "Add your full name.",
  email: "Add an email like ada@yourplace.com.",
  type: "Choose the closest one.",
  tables: "Add a number, like 18.",
  locations: "Add the area or areas you’re in.",
  phoneNg: "Add a number like 803 000 0000.",
  phone: "Check this number for the country you chose.",
  mode: "Choose how we should reach you.",
};

const validTables = (t: string) => /^\d{1,4}$/.test(t.trim()) && Number(t) > 0;

/** What each step needs before moving on, in the order the fields appear. */
export function validate(step: number, v: DemoValues): DemoErrors {
  const e: DemoErrors = {};
  if (step === 0) {
    if (!v.time) e.time = messages.time;
    return e;
  }
  if (v.name.trim().length < 2) e.name = messages.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = messages.email;
  if (!v.type) e.type = messages.type;
  if (!validTables(v.tables)) e.tables = messages.tables;
  if (!v.locations.trim()) e.locations = messages.locations;
  if (needsPhone(v.mode) && !readPhone(v.code, v.phone).ok) e.phone = v.code === "234" ? messages.phoneNg : messages.phone;
  return e;
}

/* Sending */

export type DemoRequestPayload = {
  requestId: string;
  source: "landing-page";
  contact: { name: string; email: string; phone: string | null };
  restaurant: { type: string; tables: number; locations: string };
  meeting: { mode: MeetingMode; date: string; time: string; timezone: string; startsAt: string };
};

/** Same id on every retry of one booking, so the backend can ignore duplicates. */
export const newRequestId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

export function toPayload(v: DemoValues, requestId: string): DemoRequestPayload {
  return {
    requestId,
    source: "landing-page",
    contact: {
      name: v.name.trim(),
      email: v.email.trim(),
      phone: needsPhone(v.mode) ? readPhone(v.code, v.phone).e164 : null,
    },
    restaurant: { type: v.type, tables: Number(v.tables.trim()), locations: v.locations.trim() },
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

/** Backend field path → form field and what to tell the visitor. The backend's own wording is too terse to show. */
const serverFields: Record<string, [DemoField, string]> = {
  "contact.name": ["name", messages.name],
  "contact.email": ["email", messages.email],
  "contact.phone": ["phone", messages.phone],
  "restaurant.type": ["type", messages.type],
  "restaurant.tables": ["tables", messages.tables],
  "restaurant.locations": ["locations", messages.locations],
  "meeting.mode": ["mode", messages.mode],
  "meeting.date": ["date", messages.date],
  "meeting.time": ["time", messages.time],
};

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
/** The v2 body goes to the v1 route: the backend changed v1 in place rather than adding /api/v2. */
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

/** Mock times: a couple of hours are already booked on each day, so the greyed-out state can be seen. */
async function mockSlots(date: string): Promise<string[]> {
  await new Promise((r) => setTimeout(r, 400));
  const day = Number(date.slice(8));
  return timeSlots.map((t) => t.value).filter((_, i) => i !== day % 8 && i !== (day + 3) % 8);
}

/**
 * The times still open on a day, from the backend. Only a hint: a time can still be taken before
 * the booking is sent, which the booking's 409 catches. Returns null when the list can't be loaded,
 * and the popup then offers every time rather than none.
 */
export async function fetchOpenTimes(date: string, signal?: AbortSignal): Promise<string[] | null> {
  if (useMock) return mockSlots(date);
  if (!backend) return null;
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 10_000);
  signal?.addEventListener("abort", () => stop.abort());
  try {
    const url = new URL(`${ROUTE}/availability`, backend);
    url.searchParams.set("date", date);
    const res = await fetch(url, { signal: stop.signal });
    if (!res.ok) return null;
    const body: { data?: { date?: string; slots?: unknown } } | null = await res.json().catch(() => null);
    const slots = body?.data?.slots;
    return Array.isArray(slots) ? slots.filter((s): s is string => typeof s === "string") : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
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
