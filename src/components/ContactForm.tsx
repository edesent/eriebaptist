"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const topics = [
  "I'd like to visit",
  "A prayer request",
  "A question about the Bible",
  "Something else",
];

const field =
  "mt-2 w-full rounded-sm border border-rule bg-paper px-4 py-3 text-[0.98rem] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-navy";
const label = "text-[0.72rem] font-bold uppercase tracking-[0.16em] text-muted";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setState("sending");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(body.error ?? "Something went wrong. Please try calling us.");
        setState("idle");
        return;
      }
      setState("sent");
    } catch {
      setError(`Something went wrong. Please call us at ${site.phone}.`);
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-sm border border-rule bg-cream p-10 text-center">
        <p className="script text-3xl text-gold">Thank you.</p>
        <p className="mt-4 text-[1.02rem] leading-relaxed text-body">
          Your note is on its way to us. Someone from the church will get back
          to you shortly — and if it is urgent, please do call{" "}
          <a href={`tel:${site.phoneHref}`} className="font-semibold text-navy">
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-sm border border-rule bg-cream p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">
            Your name
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="contact">
            Phone or email
          </label>
          <input
            id="contact"
            name="contact"
            required
            className={field}
            placeholder="However you'd like us to reply"
          />
        </div>
      </div>

      <div className="mt-5">
        <label className={label} htmlFor="topic">
          What is this about?
        </label>
        <select id="topic" name="topic" className={field} defaultValue={topics[0]}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label className={label} htmlFor="message">
          Your message
        </label>
        <textarea id="message" name="message" required rows={6} className={field} />
      </div>

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {error && (
        <p className="mt-5 rounded-sm border border-gold-soft bg-gold-pale px-4 py-3 text-[0.92rem] leading-relaxed text-ink">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-7 w-full rounded-full bg-navy px-7 py-4 text-[0.82rem] font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-navy-deep disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? "Sending…" : "Send to the church"}
      </button>
      <p className="mt-4 text-[0.82rem] leading-relaxed text-muted">
        Prefer to talk? Call{" "}
        <a href={`tel:${site.phoneHref}`} className="font-semibold text-navy">
          {site.phone}
        </a>{" "}
        or message us on{" "}
        <a
          href={site.facebook}
          target="_blank"
          rel="noreferrer noopener"
          className="font-semibold text-navy"
        >
          Facebook
        </a>
        .
      </p>
    </form>
  );
}
