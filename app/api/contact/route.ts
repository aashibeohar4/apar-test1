import { NextResponse } from "next/server";

// Use the Node.js runtime so any future email SDK (Resend, Postmark, Nodemailer)
// works without edge limitations.
export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
  /** Honeypot — real users never fill this. */
  botField?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const company = (payload.company ?? "").trim();
  const message = (payload.message ?? "").trim();
  const botField = (payload.botField ?? "").trim();

  // Spam trap: pretend success so bots don't learn anything.
  if (botField) {
    return NextResponse.json({ ok: true });
  }

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Name is required.";
  if (!email || !EMAIL_RE.test(email)) {
    errors.email = "A valid email address is required.";
  }
  if (message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors },
      { status: 422 },
    );
  }

  // ---------------------------------------------------------------------------
  // TODO: Wire up a transactional email provider to actually deliver enquiries.
  //
  //   1. Add the API key to `.env.local` (see `.env.example`):
  //        CONTACT_EMAIL_API_KEY=...        <-- your provider's API key
  //        CONTACT_TO_EMAIL=hello@apar.studio
  //
  //   2. Send the email, e.g. with Resend:
  //        import { Resend } from "resend";
  //        const resend = new Resend(process.env.CONTACT_EMAIL_API_KEY);
  //        await resend.emails.send({
  //          from: "APAR Website <website@apar.studio>",
  //          to: process.env.CONTACT_TO_EMAIL!,
  //          replyTo: email,
  //          subject: `New enquiry from ${name}`,
  //          text: `${name} (${email})${company ? ` · ${company}` : ""}\n\n${message}`,
  //        });
  //
  //   3. Return a 500 if the provider call throws so the client shows an error.
  // ---------------------------------------------------------------------------

  // Until a provider is configured, log server-side so the flow is testable.
  console.info("[contact] New enquiry", { name, email, company, message });

  return NextResponse.json({ ok: true });
}

// Any other method on this route returns 405 automatically, but we make GET
// explicit so a browser visit is informative rather than a crash.
export function GET() {
  return NextResponse.json(
    { error: "Method Not Allowed. Submit the contact form via POST." },
    { status: 405 },
  );
}
