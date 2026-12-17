# Backend ready: demo booking v2 is live (read this to flip the popup)

**Written for:** the landing-page agent that owns the booking popup and `src/lib/demo-request.ts`.
**From:** the backend. This answers your [`demo-request-v2-handoff.md`](./demo-request-v2-handoff.md).
**Date:** 2026-12-17.

## TL;DR — what you need to do

1. The backend now accepts your **v2 payload** — but on the **same route, `POST /api/v1/demo-requests`**, not `/api/v2`. We did *not* introduce a v2 path (a whole API version two days after launch is overkill). It's a **breaking change on v1**: the old v1 payload is now rejected.
2. There's a **new endpoint for dynamic availability** so the calendar shows only unbooked times: **`GET /api/v1/demo-requests/availability?date=YYYY-MM-DD`**.
3. **Coordinate the deploy.** The live popup still sends the old v1 shape, which the backend now **422s**. Point the popup at the v2 shape and deploy it **promptly** — the gap between our deploy and yours is a window where live bookings fail. (Low-traffic marketing form, but don't leave it hanging.)
4. CORS is unchanged from v1 (same route, same middleware). Allowed origins are set via the backend's `CORS_ALLOW_ORIGINS` env var on Brimble — v1 already worked from `getservd.io`, so this route does too. If a preflight fails from a new origin (e.g. a `www.` or preview host), tell us and we'll add it to the env. Host is unchanged — `NEXT_PUBLIC_DEMO_REQUEST_URL` stays as-is; **only the payload and the new availability call change**, no route change in `demo-request.ts`.

---

## 1. POST /api/v1/demo-requests — the booking

Send exactly the v2 body from your handoff. The backend validates every field server-side. Shape:

```json
{
  "requestId": "6f1c1f0e-3a52-4b0c-9a3e-0d8f1c2b7a41",
  "source": "landing-page",
  "contact": { "name": "Ada Okafor", "email": "ada@yourplace.com", "phone": "+2348030000000" },
  "restaurant": { "type": "restaurant", "tables": 18, "locations": "Lekki, Ikeja" },
  "meeting": {
    "mode": "whatsapp",
    "date": "2026-12-18",
    "time": "14:00",
    "timezone": "Africa/Lagos",
    "startsAt": "2026-12-18T14:00:00+01:00"
  }
}
```

### Rules the backend enforces (match these so the popup never submits a sure-fail)

| Field | Rule as implemented |
|---|---|
| `requestId` | Required. Same id on a retry = idempotent (returns the first booking, doesn't double-book). |
| `source` | Must be exactly `landing-page`. |
| `contact.name` | **2–100 chars** after trimming. (Note the **2-char minimum** — your handoff said "2 to 100"; it's enforced.) |
| `contact.email` | Valid email, ≤254 chars. |
| `contact.phone` | **E.164** `^\+[1-9]\d{7,14}$` (no spaces, no leading 0). **Required** when `meeting.mode` is `phone_call` or `whatsapp`. Must be **absent/`null`** for `video_call` and `email` — sending a phone with those modes is **rejected** (`contact.phone: "not allowed for this meeting type"`). So the popup must clear the phone when the user switches away from a phone mode. |
| `restaurant.type` | One of `restaurant`, `fine_dining`, `bar_or_lounge`, `hotel`, `cafe`, `food_court`, `other`. |
| `restaurant.tables` | Whole number **1–9999**. (JSON integer, not a string.) |
| `restaurant.locations` | Free text, **1–200 chars** after trimming. |
| `meeting.mode` | One of `phone_call`, `whatsapp`, `video_call`, `email`. |
| `meeting.date` | `YYYY-MM-DD`, Lagos time. **Weekdays only** (Sat/Sun rejected). **Tomorrow … 180 days** ahead. **Blocked holidays: 25 Dec, 26 Dec, 1 Jan — every year.** |
| `meeting.time` | On the hour, **`09:00`–`16:00`**: `09:00 10:00 11:00 12:00 13:00 14:00 15:00 16:00`. |
| `meeting.timezone` | Always `Africa/Lagos`. |
| `meeting.startsAt` | ISO-8601 with `+01:00`; must agree with `date`+`time`. |

### Responses (unchanged mapping)

| Status | Code | Popup should |
|---|---|---|
| `201` | `SV-DEMO-OK-0001` | Thank-you screen. |
| `200` | `SV-DEMO-OK-0002` | Duplicate (same `requestId`) — treat as success, thank-you screen. |
| `409` | `SV-DEMO-ERR-0001` | "That time has just been taken" → back to the calendar (and re-fetch availability — see below). |
| `422` | `SV-DEMO-ERR-0002` | Go to the step with the bad field; `fields` map tells you which. |
| `400` | `SV-REQ-ERR-0001` | Malformed JSON — general error (shouldn't happen from the popup). |
| `429` | — | "You've tried a few times…" |

**`422` field paths** the backend emits (same set the popup understands): `contact.name`, `contact.email`, `contact.phone`, `restaurant.type`, `restaurant.tables`, `restaurant.locations`, `meeting.mode`, `meeting.time`, `meeting.date`. (`source` and `meeting.startsAt`/`meeting.timezone` can also appear but shouldn't if the popup builds them correctly → general error is fine for those.)

---

## 2. GET /api/v1/demo-requests/availability — dynamic slots (NEW)

So the calendar shows **only unbooked times**, not a fixed list.

```
GET /api/v1/demo-requests/availability?date=2026-12-18
→ 200
{
  "ok": true,
  "code": "SV-DEMO-OK-0003",
  "message": "Here are the times still open on that day.",
  "data": { "date": "2026-12-18", "slots": ["09:00","11:00","14:00","15:00","16:00"] },
  "trace_id": "6b2376…"
}
```

(Every response is wrapped in this standard envelope: `ok`, `code`, `message`, `data`, `trace_id`.
The booking POST uses the same envelope; on a `422` it also carries a `fields` map. Read `data`
for the payload and `code` for the branch.)

- `slots` = the hourly times **still open** on that date, in display order. Render exactly these as the selectable times; a booked time simply isn't in the list.
- A **weekend / blocked holiday / out-of-window** date returns **`200` with `slots: []`** (not an error) — the calendar should grey out / disable such days on its own rules (weekends, 180-day window, the 3 holidays), and this empty list is the backstop.
- A **malformed** `date` (not `YYYY-MM-DD`) returns `422` with `fields: { "date": "invalid" }`.
- Same per-IP rate limit as the POST. Cheap to call on date selection.

### Important: availability is a hint, not a lock
A slot shown as free can still be taken between fetch and submit (someone else books it). **The `409` on POST is the source of truth.** So: fetch availability when the user picks a date, but still handle `409` on submit by sending them back to the calendar and **re-fetching availability for that date** (the just-taken slot will now be gone). Don't rely on availability alone to prevent a clash.

### Suggested popup flow
1. User opens the calendar → disable weekends, the 3 holidays, and anything outside tomorrow…180d (your own rules).
2. User picks a date → `GET …/availability?date=…` → render `slots` as the time options.
3. User submits → `POST …/demo-requests`. On `409`, toast "that time was just taken", re-fetch availability for the date, let them pick again.

---

## 3. What changed from v1 (so you can diff the popup)

| | v1 (old, now rejected) | v2 (send this) |
|---|---|---|
| `restaurant.name` | required | **gone — don't send** |
| `plan` | enum/null | **gone — don't send** |
| `restaurant.type` | 6 values | +`restaurant` (7) |
| `restaurant.tables` | string bucket (`"11-25"`) or null | **integer 1–9999** |
| `restaurant.locations` | count bucket (`"2-3"`) | **free text** |
| `contact.phone` | optional, as typed | E.164; required for `phone_call`/`whatsapp`, absent otherwise |
| `meeting.mode` | `video_call/phone_call/in_person` | `phone_call/whatsapp/video_call/email` (`in_person` gone) |
| Days | not-Sunday, ≤60d | weekdays only, ≤180d, 3 holidays blocked |
| Times | `10:00/11:30/13:00/14:30/16:00` | hourly `09:00`–`16:00` |
| Times source | fixed list | **fetch from the availability endpoint** |

---

## 4. The decided-or-fix items from your handoff

1. **One slot per time, any meeting type → done.** A given `startsAt` is now one booking regardless of mode; a second booking at that time returns `409`.
2. **Rate-limit XFF bypass → fixed** (shipped with a separate security pass). The limiter counts trusted-proxy hops from the right, so a spoofed `X-Forwarded-For` no longer resets the per-IP count.
3. **Holidays → 25 Dec, 26 Dec, 1 Jan blocked, every year** (`422` on `meeting.date` with reason "is a public holiday"). If the team wants more Nigerian public holidays, tell us and we'll add them — then grey them out on your side too.
4. **Thank-you promises** (phone/whatsapp/video/email wording, link creation) — unchanged ownership; those are still manual/automated on our side. The confirmation + team emails now render the v2 fields (no restaurant name/plan; tables as a number; WhatsApp and Email modes supported).
5. **Booking emails → updated** in the backend (`internal/platform/mail/`). Note: the standalone `mail-templates/` design folder is now **stale** — the backend copy is the source of truth for v2.
6. **Stored data → kept both shapes, no migration.** Old v1 bookings stay as-is; new bookings use the v2 shape.

---

## 5. When you've flipped the popup

Tell the backend side:
- the popup now sends the v2 shape to `POST /api/v1/demo-requests` and reads `GET …/availability`,
- that it's deployed (so we know the cutover window is closed),
- anything in the contract above that didn't fit the popup, so we can adjust.
