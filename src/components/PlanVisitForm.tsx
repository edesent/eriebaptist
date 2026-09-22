"use client";

import { useEffect, useRef, useState } from "react";
import {
  MIN_FILL_MS,
  SERVICE_OPTIONS,
  type FieldErrors,
} from "@/lib/planVisit/validation";
import { site } from "@/lib/site";

// This posts to our own /api/plan-visit route, which screens, rate-limits and
// validates the request before handing it to the chat backend — so it lands in
// the church's Slack channel, on a phone, within seconds. Nothing here talks to
// that backend directly, so no key is shipped to the browser.

const field =
  "mt-2 w-full rounded-sm border border-rule bg-paper px-4 py-3 text-[0.98rem] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-navy";
const fieldBad = "border-gold-bright";
const label = "text-[0.72rem] font-bold uppercase tracking-[0.16em] text-muted";

type Status = "idle" | "sending" | "sent";

export default function PlanVisitForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  // When the form first appeared, and a stable id for this attempt. Together
  // they let the server tell a person from a script, and shrug off a
  // double-click without sending the church two copies.
  const openedAt = useRef(0);
  const attemptId = useRef("");

  useEffect(() => {
    openedAt.current = Date.now();
    attemptId.current =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);

    setError(null);
    setFieldErrors({});
    setStatus("sending");

    try {
      // Someone who filled it in faster than the speed trap allows simply waits
      // out the remainder, rather than being told they looked like spam.
      const elapsed = Date.now() - openedAt.current;
      if (elapsed < MIN_FILL_MS) {
        await new Promise((r) => setTimeout(r, MIN_FILL_MS - elapsed));
      }

      const res = await fetch("/api/plan-visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(values.get("name") ?? "").trim(),
          phone: String(values.get("phone") ?? "").trim(),
          email: String(values.get("email") ?? "").trim(),
          preferredTime: String(values.get("preferredTime") ?? ""),
          partySize: String(values.get("partySize") ?? "").trim(),
          notes: String(values.get("notes") ?? "").trim(),
          website: String(values.get("website") ?? ""),
          elapsedMs: Date.now() - openedAt.current,
          __idempotencyKey: attemptId.current,
        }),
      });

      const body = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string; fieldErrors?: FieldErrors }
        | null;

      if (!res.ok) {
        setFieldErrors(body?.fieldErrors ?? {});
        setError(
          body?.error ??
            `Something went wrong sending that. Please call us at ${site.phone}.`,
        );
        setStatus("idle");
        return;
      }

      setStatus("sent");
      form.reset();
    } catch {
      setError(`Something went wrong sending that. Please call us at ${site.phone}.`);
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-sm border border-rule bg-cream p-10 text-center">
        <p className="script text-3xl text-gold">We will be looking for you.</p>
        <p className="mx-auto mt-4 max-w-md text-[1.02rem] leading-relaxed text-body">
          Someone from the church will reach out before you come, so there is a
          familiar face waiting at the door. If anything changes, call{" "}
          <a href={`tel:${site.phoneHref}`} className="font-semibold text-navy">
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-sm border border-rule bg-cream p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={label} htmlFor="pv-name">
            Your name
          </label>
          <input
            id="pv-name"
            name="name"
            required
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
            className={`${field} ${fieldErrors.name ? fieldBad : ""}`}
          />
          {fieldErrors.name && (
            <p className="mt-2 text-[0.85rem] text-navy">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label className={label} htmlFor="pv-phone">
            Phone
          </label>
          <input
            id="pv-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(fieldErrors.phone)}
            className={`${field} ${fieldErrors.phone ? fieldBad : ""}`}
          />
          {fieldErrors.phone && (
            <p className="mt-2 text-[0.85rem] text-navy">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label className={label} htmlFor="pv-email">
            Email <span className="normal-case tracking-normal">(if you prefer)</span>
          </label>
          <input
            id="pv-email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            className={`${field} ${fieldErrors.email ? fieldBad : ""}`}
          />
          {fieldErrors.email && (
            <p className="mt-2 text-[0.85rem] text-navy">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label className={label} htmlFor="pv-time">
            Which service?
          </label>
          <select
            id="pv-time"
            name="preferredTime"
            defaultValue={SERVICE_OPTIONS[1]}
            className={field}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={label} htmlFor="pv-party">
            Who is coming?
          </label>
          <input
            id="pv-party"
            name="partySize"
            placeholder="Just me, or two adults and three children"
            aria-invalid={Boolean(fieldErrors.partySize)}
            className={`${field} ${fieldErrors.partySize ? fieldBad : ""}`}
          />
          {fieldErrors.partySize && (
            <p className="mt-2 text-[0.85rem] text-navy">
              {fieldErrors.partySize}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label className={label} htmlFor="pv-notes">
          Anything we should know?{" "}
          <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <textarea
          id="pv-notes"
          name="notes"
          rows={4}
          placeholder="Ages of the children, a question about the nursery, whether you need a ride — anything at all."
          aria-invalid={Boolean(fieldErrors.notes)}
          className={`${field} ${fieldErrors.notes ? fieldBad : ""}`}
        />
        {fieldErrors.notes && (
          <p className="mt-2 text-[0.85rem] text-navy">{fieldErrors.notes}</p>
        )}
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
        <p
          role="alert"
          className="mt-5 rounded-sm border border-gold-soft bg-gold-pale px-4 py-3 text-[0.92rem] leading-relaxed text-ink"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-7 w-full rounded-full bg-navy px-7 py-4 text-[0.82rem] font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-navy-deep disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Tell us you are coming"}
      </button>

      <p className="mt-4 text-[0.82rem] leading-relaxed text-muted">
        You are welcome to come with no notice at all — this is only so we can
        watch for you. Prefer to talk? Call{" "}
        <a href={`tel:${site.phoneHref}`} className="font-semibold text-navy">
          {site.phone}
        </a>
        .
      </p>
    </form>
  );
}
