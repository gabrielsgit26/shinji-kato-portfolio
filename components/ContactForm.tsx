"use client";
import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSending(true); setStatus("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Message could not be sent.");
      setStatus("Thanks — your message has been sent."); form.reset();
    } catch (err) { setStatus(err instanceof Error ? err.message : "Something went wrong. Please try again."); }
    finally { setSending(false); }
  }
  return <form className="form" onSubmit={submit}>
    <label>Your name<input name="name" placeholder="Your name" required maxLength={100}/></label>
    <label>Email address<input name="email" type="email" placeholder="you@company.com" required maxLength={200}/></label>
    <label>Your message<textarea name="message" placeholder="Tell me about your project..." rows={5} minLength={10} maxLength={5000} required/></label>
    <button className="button" disabled={sending}>{sending ? "Sending..." : "Send message"} <b>↗</b></button>
    {status && <p className="status" role="status">{status}</p>}<p className="form-note">Your details are used only to respond to your enquiry.</p>
  </form>;
}
