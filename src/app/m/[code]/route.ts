import { site } from "@/lib/site";

/**
 * Table-QR short link. A printed QR encodes `getservd.io/m/<code>` (the shortest on-table URL we can
 * manage); this handler server-redirects it to the guest ordering app at `<guestAppUrl>/<code>`, where
 * the storefront serves the menu for that table code. A real HTTP redirect (not a client bounce) means
 * link-preview crawlers (WhatsApp, iMessage, Slack, …) follow it to the guest app and render the right
 * preview. There is no `/t/` segment and no token prefix anywhere — the code stands alone.
 */

// A table code is our minted alphabet only (A–Z a–z 2–9, no 0/O/1/l/I). Reject anything else so this
// route never forwards arbitrary paths to the guest host.
const CODE_RE = /^[A-HJ-NP-Za-hj-np-z2-9]{4,24}$/;

export async function GET(_request: Request, ctx: { params: Promise<{ code: string }> }) {
  const { code } = await ctx.params;

  if (!code || !CODE_RE.test(code)) {
    // Not a plausible table code — send them to the marketing home rather than the guest app.
    return Response.redirect(site.url, 307);
  }

  return Response.redirect(`${site.guestAppUrl}/${code}`, 307);
}
