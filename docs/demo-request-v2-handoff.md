# Handoff: new demo booking fields (v2)

> **Answered.** The backend built this on the existing `/api/v1/demo-requests` route, not `/api/v2`, and added an availability endpoint. See [demo-request-v2-backend-ready.md](demo-request-v2-backend-ready.md). The rest of this page is kept as sent.

For whoever owns the backend. The booking popup on getservd.io is being redesigned and asks different questions. This is what the backend must accept before the new popup can go live.

**The site side is built but not live.** The new popup already sends exactly this v2 request to `POST /api/v2/demo-requests`, and waits for the backend before it ships. The live site still sends the old v1 shape to `POST /api/v1/demo-requests`, so keep v1 working until the new site is live.

## What to build

A new route, **`POST /api/v2/demo-requests`**, with the body below. Same CORS, rate limit, `requestId` duplicate check and status codes as v1. After the new site is live and v1 has had no traffic for a while, v1 can be removed.

A new route rather than changing v1 means neither side has to deploy at the same moment as the other. The site switches to v2 the moment the backend says it's ready.

## Request

```json
{
  "requestId": "6f1c1f0e-3a52-4b0c-9a3e-0d8f1c2b7a41",
  "source": "landing-page",
  "contact": {
    "name": "Ada Okafor",
    "email": "ada@yourplace.com",
    "phone": "+2348030000000"
  },
  "restaurant": {
    "type": "restaurant",
    "tables": 18,
    "locations": "Lekki, Ikeja"
  },
  "meeting": {
    "mode": "whatsapp",
    "date": "2026-12-18",
    "time": "14:00",
    "timezone": "Africa/Lagos",
    "startsAt": "2026-12-18T14:00:00+01:00"
  }
}
```

Every key is always present. `contact.phone` is the only one that can be `null`.

| Field | Type | Null? | Rule |
|---|---|---|---|
| `requestId` | string | No | Same as v1. A retry sends the same id. |
| `source` | string | No | Always `landing-page` |
| `contact.name` | string | No | 2 to 100 characters after trimming |
| `contact.email` | string | No | Valid email, up to 254 characters |
| `contact.phone` | string | Yes | **Required when `meeting.mode` is `phone_call` or `whatsapp`, `null` otherwise.** E.164: `+`, country code, number, no spaces (`^\+[1-9]\d{7,14}$`). The site removes the leading 0. |
| `restaurant.type` | string | No | `restaurant`, `fine_dining`, `bar_or_lounge`, `hotel`, `cafe`, `food_court`, `other` |
| `restaurant.tables` | integer | No | 1 to 9999 |
| `restaurant.locations` | string | No | Free text naming the areas, such as `Lekki, Ikeja`. 1 to 200 characters after trimming. |
| `meeting.mode` | string | No | `phone_call`, `whatsapp`, `video_call`, `email` |
| `meeting.date` | string | No | `YYYY-MM-DD` in Lagos time. Monday to Friday only, from tomorrow up to 180 days ahead. Not 25 Dec, 26 Dec or 1 Jan. |
| `meeting.time` | string | No | On the hour, 9 am to 4 pm: `09:00`, `10:00`, `11:00`, `12:00`, `13:00`, `14:00`, `15:00`, `16:00` |
| `meeting.timezone` | string | No | Always `Africa/Lagos` |
| `meeting.startsAt` | string | No | `date` and `time` as ISO 8601 with `+01:00` |

Countries in the phone picker: Nigeria +234 (the default), Benin +229, Cameroon +237, Canada and US +1, Côte d'Ivoire +225, Egypt +20, Ethiopia +251, Ghana +233, Kenya +254, Rwanda +250, Senegal +221, South Africa +27, Tanzania +255, Togo +228, Uganda +256, United Arab Emirates +971, United Kingdom +44. You don't have to limit to these; any valid E.164 number is fine.

## What changed from v1

| | v1 | v2 |
|---|---|---|
| `restaurant.name` | Required | **Removed** |
| `plan` | `starter` / `pro` / `business` / `null` | **Removed** |
| `restaurant.type` | 6 values | Adds `restaurant` |
| `restaurant.tables` | Range string (`11-25`) or `null` | Whole number, required |
| `restaurant.locations` | Count (`2-3`) | Free text of area names |
| `contact.phone` | Optional, as typed | E.164, required for phone call and WhatsApp |
| `meeting.mode` | `video_call`, `phone_call`, `in_person` | `phone_call`, `whatsapp`, `video_call`, `email` |
| Days | Any day but Sunday, up to 60 days | Weekdays only, up to 180 days, 3 holidays blocked |
| Times | `10:00`, `11:30`, `13:00`, `14:30`, `16:00` | Every hour, `09:00` to `16:00` |

## Responses

Same as v1:

| Status | Popup shows |
|---|---|
| `201` | The thank-you screen |
| `409` | "That time has just been taken" and goes back to the calendar |
| `422` with `fields` | Goes to the step with the problem and marks the field |
| `429` | "You've tried a few times in a row…" |
| Anything else | The general error |

`422` field paths the popup understands: `contact.name`, `contact.email`, `contact.phone`, `restaurant.type`, `restaurant.tables`, `restaurant.locations`, `meeting.mode`, `meeting.date`, `meeting.time`. Any other path shows the general error.

## Things to decide or fix on your side

1. **A time slot is one slot, whatever the meeting type.** In v1 the same time could be booked twice under different meeting types. In v2, return `409` if any booking already holds that date and time.
2. **Rate limit.** In v1 it could be skipped by sending a made-up `X-Forwarded-For` header. Worth fixing while you're in here.
3. **Public holidays.** The site blocks only 25 Dec, 26 Dec and 1 Jan. If the team wants other Nigerian public holidays blocked, reject them with `422` on `meeting.date` and tell us so the calendar can grey them out too.
4. **What the thank-you screen promises.** Someone has to do these, by hand or automated:
   - Phone call: "We'll call +234 803 000 0000 on Thursday 18 December at 2 pm."
   - WhatsApp: "We'll message +234 803 000 0000 on WhatsApp on …"
   - Video call: "We'll send a video link to ada@yourplace.com for …" (someone has to create and send the link)
   - Email: "We'll write to ada@yourplace.com on …"
   - All end with "If service gets busy, we're happy to move it."
5. **Booking emails** (`/Users/feranmi/codebases/2027/mail-templates/`). The `Booking` struct and both templates show restaurant name, plan, table range, location count and the old meeting types. They need updating to the v2 fields: drop restaurant name and plan, show tables as a number and locations as text, add the WhatsApp and Email meeting types.
6. **Stored data.** Old bookings have the v1 shape. Decide whether to keep both shapes or migrate. Either is fine for the site.

## When it's ready

Tell the landing page side:

- that `POST /api/v2/demo-requests` is live on `https://servd-backend.brimble.app`
- whether CORS allows `https://getservd.io` on the new route
- any rule you changed from this document

The site then points the new popup at v2. `NEXT_PUBLIC_DEMO_REQUEST_URL` stays the host. Only the route in `src/lib/demo-request.ts` changes.
