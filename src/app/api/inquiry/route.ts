const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const KINDS = new Set(["contact", "booking", "conference", "newsletter", "order"]);

/**
 * Receives every form on the site (contact, booking, conference RFP, newsletter, shop orders).
 * It validates the payload and acknowledges it. Hook up an email or CRM provider here
 * (for example Resend) to actually deliver the enquiries — see README.md.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const kind = typeof body.kind === "string" ? body.kind : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";

  if (!KINDS.has(kind)) {
    return Response.json({ ok: false, error: "invalid_kind" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return Response.json({ ok: false, error: "invalid_email" }, { status: 422 });
  }
  if (kind !== "newsletter") {
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!name || name.length > 120) {
      return Response.json({ ok: false, error: "invalid_name" }, { status: 422 });
    }
  }
  if (JSON.stringify(body).length > 10_000) {
    return Response.json({ ok: false, error: "too_large" }, { status: 413 });
  }

  return Response.json({ ok: true });
}
