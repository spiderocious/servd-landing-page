import { site } from "@/lib/site";

/**
 * Private pre-launch entry point: `getservd.io/login` sends you to Servd. Nothing on the marketing page
 * links here yet (we haven't gone live) — this URL is shared by hand with the co-founder / testers.
 *
 * It redirects to the Owner app, NOT directly to accounts. The Owner app already owns the sign-in
 * handoff: with no session its auth guard sends the browser to the accounts front door with
 * `?target=owner&redirect_uri=<owner>/auth/callback`; with a session it opens the dashboard. Staff
 * (kitchen/waiter) who come in this way are corrected to their own app by the backend at login. So the
 * only thing the landing page needs to know is the Owner app's origin.
 */
export function GET() {
  return Response.redirect(`${site.ownerAppUrl}/owner/dashboard`, 307);
}
