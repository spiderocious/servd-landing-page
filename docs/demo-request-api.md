# Demo request API

The popup sends the **v2** request body to `POST /api/v1/demo-requests` (the backend changed v1 in place; there is no `/api/v2`),
and reads the open times for a day from `GET /api/v1/demo-requests/availability?date=YYYY-MM-DD`.
The backend's contract is [demo-request-v2-backend-ready.md](demo-request-v2-backend-ready.md), which answers
[demo-request-v2-handoff.md](demo-request-v2-handoff.md).

The backend now rejects the old v1 body, which the site live before the redesign still sends.

## Connecting it

Set `NEXT_PUBLIC_DEMO_REQUEST_URL` in Netlify to the backend host, such as `https://api.example.com`, then redeploy.
The site adds `/api/v1/demo-requests` itself. The value is fixed at build time.

## Testing with the mock

`pnpm dev` uses a mock when no URL is set. It prints the payload to the browser console and succeeds after about a second. The mock shows two times as booked on each day.
To see the error messages, use an email starting with:

- `fail@` for the general error
- `taken@` for "That time has just been taken" (back to the calendar)
- `busy@` for the "too many tries" error

The code is in `src/lib/demo-request.ts`.
