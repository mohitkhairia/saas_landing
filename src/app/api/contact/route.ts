import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  budget?: string;
  timeline?: string;
  services?: string;
  message?: string;
  website?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot — silently accept to avoid signaling bots, but don't store.
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();

  if (!name || name.length < 2) {
    return NextResponse.json({ error: "Please share your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please share a valid email." }, { status: 400 });
  }
  if (!message || message.length < 10) {
    return NextResponse.json(
      { error: "Tell us a little more about the project." },
      { status: 400 }
    );
  }

  const record = {
    timestamp: new Date().toISOString(),
    name,
    email,
    company: (body.company || "").trim(),
    budget: (body.budget || "").trim(),
    timeline: (body.timeline || "").trim(),
    services: (body.services || "").trim(),
    message,
    userAgent: req.headers.get("user-agent") || "",
    referer: req.headers.get("referer") || "",
  };

  const sheetUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;

  if (!sheetUrl) {
    // No webhook configured — log in dev so the form still works locally.
    console.warn(
      "[contact] GOOGLE_SHEET_WEBHOOK_URL not set. Logging submission instead.",
      record
    );
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const res = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
      cache: "no-store",
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("[contact] Sheet webhook error", res.status, text);
      return NextResponse.json(
        { error: "Could not save your message. Try again shortly." },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("[contact] Sheet webhook fetch failed", err);
    return NextResponse.json(
      { error: "Network issue saving your message. Please retry." },
      { status: 502 }
    );
  }
}
