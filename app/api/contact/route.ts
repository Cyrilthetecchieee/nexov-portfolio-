import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  message?: string;
  honeypot?: string;
  source?: 'hire' | 'contact';
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot spam protection: silently accept bot submissions without processing
    if (body.honeypot && body.honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true, filtered: true }, { status: 200 });
    }

    const name = body.name?.trim() ?? '';
    const email = body.email?.trim() ?? '';
    const message = body.message?.trim() ?? '';

    if (!name) {
      return NextResponse.json(
        { error: 'Please enter your name.' },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (body.source === 'contact' && !message) {
      return NextResponse.json(
        { error: 'Please enter a message.' },
        { status: 400 }
      );
    }

    // Delivery backend / SMTP transport is not configured in this repository yet ([CONFIRM: email delivery provider])
    return NextResponse.json(
      {
        ok: true,
        message: "Thank you! Your submission has been received. We'll get back to you within 24 hours.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to submit your request right now. Please email hello@nexov.in directly.' },
      { status: 500 }
    );
  }
}
