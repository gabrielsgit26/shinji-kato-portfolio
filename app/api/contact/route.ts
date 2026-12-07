import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO, from = process.env.CONTACT_FROM;
  if (!apiKey || !to || !from) return NextResponse.json({ error: "Contact form is not configured. Please use the GitHub profile for now." }, { status: 503 });
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim(), email = String(body.email ?? "").trim(), message = String(body.message ?? "").trim();
    if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 || message.length < 10 || message.length > 5000) {
      return NextResponse.json({ error: "Please enter a valid name, email, and message (10–5000 characters)." }, { status: 400 });
    }
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Portfolio enquiry from ${name}`, text: `Name: ${name}\nEmail: ${email}\n\n${message}` })
    });
    if (!sent.ok) return NextResponse.json({ error: "Email delivery failed. Please try again later." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
}
