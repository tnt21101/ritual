import { NextRequest, NextResponse } from "next/server";

type WaitlistPayload = {
  email?: string;
  source?: string;
  timestamp?: string;
  utm?: Record<string, string>;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizePayload(payload: WaitlistPayload) {
  const email = payload.email?.trim().toLowerCase();

  if (!email || !EMAIL_REGEX.test(email)) {
    return { ok: false as const, message: "Please enter a valid email address." };
  }

  const utm =
    payload.utm && Object.keys(payload.utm).length > 0
      ? Object.fromEntries(
          Object.entries(payload.utm)
            .filter(([, value]) => typeof value === "string" && value.trim().length > 0)
            .map(([key, value]) => [key, value.trim()])
        )
      : undefined;

  return {
    ok: true as const,
    payload: {
      email,
      source: payload.source?.trim() || "landing_page",
      timestamp: payload.timestamp?.trim() || new Date().toISOString(),
      ...(utm ? { utm } : {}),
    },
  };
}

export async function POST(request: NextRequest) {
  let body: WaitlistPayload;

  try {
    body = (await request.json()) as WaitlistPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "We could not read your submission." },
      { status: 400 }
    );
  }

  const normalized = normalizePayload(body);

  if (!normalized.ok) {
    return NextResponse.json(
      { ok: false, message: normalized.message },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      { ok: false, message: "Waitlist submissions are not configured yet." },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(normalized.payload),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, message: "The waitlist is temporarily unavailable. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, message: "We could not save your email right now. Please try again." },
      { status: 502 }
    );
  }
}
