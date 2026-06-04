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

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    // EmailJS not configured — log in dev so the form still works locally.
    console.warn(
      "[contact] EmailJS env vars not set. Logging submission instead.",
      record
    );
    return NextResponse.json({ ok: true, sent: false });
  }

  // Variables exposed to the EmailJS template (use {{name}}, {{email}}, etc.).
  const template_params = {
    name: record.name,
    email: record.email,
    company: record.company || "—",
    budget: record.budget || "—",
    timeline: record.timeline || "—",
    services: record.services || "—",
    message: record.message,
    submitted_at: record.timestamp,
  };

  try {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        accessToken: privateKey, // required for server-side (non-browser) calls
        template_params,
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("[contact] EmailJS error", res.status, text);
      return NextResponse.json(
        { error: "Could not send your message. Try again shortly." },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true, sent: true });
  } catch (err) {
    console.error("[contact] EmailJS request failed", err);
    return NextResponse.json(
      { error: "Network issue sending your message. Please retry." },
      { status: 502 }
    );
  }
}
