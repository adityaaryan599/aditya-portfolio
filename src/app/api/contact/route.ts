import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  /** Honeypot field — real visitors never fill this in. */
  company?: unknown;
};

function cleanString(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 },
    );
  }

  // Honeypot: silently accept bot submissions without sending anything.
  if (cleanString(payload.company, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = cleanString(payload.name, 120);
  const email = cleanString(payload.email, 254);
  const subject = cleanString(payload.subject, 200);
  const message = cleanString(payload.message, 5000);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: 'Please fill in your name, email and message.' },
      { status: 400 },
    );
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 },
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: 'Please write a slightly longer message.' },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    // Honest failure: email delivery is not configured on this deployment.
    return NextResponse.json(
      {
        error:
          'The contact form is not configured to send email yet. Please email me directly instead.',
        code: 'email_not_configured',
      },
      { status: 503 },
    );
  }

  const emailSubject = subject
    ? `Portfolio contact: ${subject}`
    : `Portfolio contact from ${name}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    subject ? `Subject: ${subject}` : null,
    '',
    message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  let response: Response;
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: emailSubject,
        text,
      }),
    });
  } catch {
    return NextResponse.json(
      {
        error:
          'Your message could not be sent right now. Please email me directly instead.',
      },
      { status: 502 },
    );
  }

  if (!response.ok) {
    return NextResponse.json(
      {
        error:
          'Your message could not be sent right now. Please email me directly instead.',
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
