import { site } from "@/lib/site";

/**
 * Table-QR short link. A printed QR encodes `getservd.io/m/<code>` (the shortest on-table URL we can
 * manage); this handler server-redirects it to the guest ordering app at `<guestAppUrl>/<code>`, where
 * the storefront serves the menu for that table code. A real HTTP redirect (not a client bounce) means
 * link-preview crawlers (WhatsApp, iMessage, Slack, …) follow it to the guest app and render the right
 * preview. There is no `/t/` segment and no token prefix anywhere — the code stands alone.
 */

// Two shapes are valid, and nothing else — so this route never forwards arbitrary paths to the guest host:
//  1. a minted table code: our alphabet only (A–Z a–z 2–9, no 0/O/1/l/I), 4–24 chars;
//  2. a table's custom link ("slug", set by the owner): 3–40 lowercase letters/digits/hyphens, no leading
//     or trailing hyphen — exactly what the backend allows (see table.slug.go).
const CODE_RE = /^(?:[A-HJ-NP-Za-hj-np-z2-9]{4,24}|[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9]))$/;

export async function GET(_request: Request, ctx: { params: Promise<{ code: string }> }) {
  const { code } = await ctx.params;

  if (!code || !CODE_RE.test(code)) {
    // Not a plausible table code — send them to the marketing home rather than the guest app.
    return Response.redirect(site.url, 307);
  }

  return Response.redirect(`${site.guestAppUrl}/${code}`, 307);
}
