import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asString(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

/**
 * Contact endpoint. Validates input server-side and "accepts" the message.
 *
 * There is no email provider wired up yet, so the message is logged on the
 * server rather than delivered. This is deliberately honest: the client only
 * shows the sealed-letter confirmation when this route returns ok:true, and
 * that happens only after validation passes. To actually deliver mail, plug a
 * provider (Resend, SMTP, etc.) into the marked section below — the contract
 * with the client stays the same.
 */
export async function POST(req: Request) {
  let data: ContactPayload;
  try {
    data = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot: silently succeed for bots without doing anything.
  if (asString(data.company)) {
    return NextResponse.json({ ok: true });
  }

  const name = asString(data.name);
  const email = asString(data.email);
  const message = asString(data.message);

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, email and message are all required." },
      { status: 422 },
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 422 },
    );
  }
  if (message.length > 5000) {
    return NextResponse.json(
      { ok: false, error: "Message is too long." },
      { status: 422 },
    );
  }

  // ---- Delivery (plug a provider here) --------------------------------
  // e.g. await resend.emails.send({ to: OWNER, subject, text })
  // Until then, record the submission in the server log.
  console.info("[contact] new message", {
    name,
    email,
    length: message.length,
    at: new Date().toISOString(),
  });
  // ---------------------------------------------------------------------

  return NextResponse.json({ ok: true });
}
