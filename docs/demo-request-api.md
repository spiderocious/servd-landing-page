# Demo request API

The contract for the "Book a free Servd demo" popup on getservd.io. The popup sends one request, when the visitor presses **Book my demo** on the last step.

## Request

`POST <your endpoint>` with `Content-Type: application/json`. No auth header or cookies are sent.

```json
{
  "requestId": "6f1c1f0e-3a52-4b0c-9a3e-0d8f1c2b7a41",
  "source": "landing-page",
  "contact": {
    "name": "Adaeze Okafor",
    "email": "adaeze@example.com",
    "phone": "0803 000 0000"
  },
  "restaurant": {
    "name": "Peppersoup Villa",
    "type": "fine_dining",
    "tables": "11-25",
    "locations": "1"
  },
  "plan": "pro",
  "meeting": {
    "mode": "video_call",
    "date": "2026-12-16",
    "time": "14:30",
    "timezone": "Africa/Lagos",
    "startsAt": "2026-12-16T14:30:00+01:00"
  }
}
```

Every key is always present. Optional answers the visitor skipped are `null`.

| Field | Type | Can be null | Values |
|---|---|---|---|
| `requestId` | string | No | Usually a UUID, so store it as a string. A retry with nothing changed sends the same id. |
| `source` | string | No | Always `landing-page` |
| `contact.name` | string | No | Up to 100 characters |
| `contact.email` | string | No | Up to 254 characters |
| `contact.phone` | string | Yes | As typed, up to 30 characters, not normalised |
| `restaurant.name` | string | No | Up to 120 characters |
| `restaurant.type` | string | No | `fine_dining`, `bar_or_lounge`, `hotel`, `cafe`, `food_court`, `other` |
| `restaurant.tables` | string | Yes | `1-10`, `11-25`, `26-50`, `51+` |
| `restaurant.locations` | string | No | `1`, `2-3`, `4-10`, `11+` |
| `plan` | string | Yes | `starter`, `pro`, `business`. `null` means "Not sure yet" |
| `meeting.mode` | string | No | `video_call`, `phone_call`, `in_person` (Lagos) |
| `meeting.date` | string | No | `YYYY-MM-DD` in Lagos time. Tomorrow to 60 days ahead, never a Sunday |
| `meeting.time` | string | No | `10:00`, `11:30`, `13:00`, `14:30`, `16:00` |
| `meeting.timezone` | string | No | Always `Africa/Lagos` |
| `meeting.startsAt` | string | No | `date` and `time` as ISO 8601 with the `+01:00` offset |

## Response

The popup reads the status code, plus the `fields` map on a `422`. Full backend reference: `ai-engineering/sprints/002-14-12-2026-lead/backend/api-doc.md`.

| Status | What the visitor sees |
|---|---|
| Any `2xx` (suggest `201`) | "Your demo request is in", with a summary |
| `409` | "That time has just been taken. Pick another one and try again." |
| `422` with a `fields` map | The popup goes back to the step with the problem and marks the field |
| `429` | "You've tried a few times in a row. Wait a few minutes, then try again." |
| Anything else, or no reply in 15 seconds | "We couldn't send your request. Check your connection and try again." |

## What the backend needs to handle

- **CORS:** allow `POST` and the `OPTIONS` preflight from `https://getservd.io`, with the `Content-Type` header.
- **Validation:** check every field again. Anyone can call this endpoint directly.
- **Duplicates:** if a `requestId` has already been saved, return `2xx` without booking again.
- **Double bookings:** the popup doesn't know which times are taken. Return `409` if one is.
- **Confirmation email and WhatsApp:** not sent by the backend yet, but the popup mentions both: "We'll confirm by email at … before the call" and "optional, for WhatsApp reminders". Until they are automated, someone has to send them by hand.
- **Spam:** the endpoint is public, so rate limit it.

## Connecting it

Set `NEXT_PUBLIC_DEMO_REQUEST_URL` in Netlify to the backend host, such as `https://api.example.com`, then redeploy. The site adds `/api/v1/demo-requests` itself. The value is fixed at build time.

## Testing with the mock

`pnpm dev` uses a mock when no URL is set. It prints the payload to the browser console and succeeds after about a second. To see the error messages, use an email starting with:

- `fail@` for the general error
- `taken@` for the "time taken" error
- `busy@` for the "too many tries" error

The code is in `src/lib/demo-request.ts`.
