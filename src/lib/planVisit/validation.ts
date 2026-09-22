// Shared types and pure validation for the "Plan a Visit" form.
//
// Deliberately free of React, Next and network code so the browser component,
// the API route and the unit tests can all import the same rules. If a check
// only exists in the browser, a bot that skips the page skips the check too —
// so every rule that matters lives here and runs on the server.

import { services, site } from "../site";

/** The services a guest can say they are coming to. Built from `services` in
 *  site.ts, so editing the times there updates this dropdown as well. */
export const SERVICE_OPTIONS: string[] = [
  ...services.flatMap((block) =>
    block.items.map((s) => `${s.name} — ${block.day} ${s.time}`),
  ),
  "I'm not sure yet",
];

/** Every key the API route will accept. Anything else is a bot or an attack —
 *  without this an attacker can post fields the form never had. */
export const ALLOWED_FIELDS = [
  "name",
  "phone",
  "email",
  "preferredTime",
  "partySize",
  "notes",
  "website", // honeypot, matching the contact form
  "botcheck", // second honeypot
  "elapsedMs",
  "__idempotencyKey",
] as const;

/** A real person takes longer than this to fill the form out. */
export const MIN_FILL_MS = 2500;

export const LIMITS = {
  name: 80,
  phone: 30,
  email: 120,
  partySize: 40,
  notes: 1000,
} as const;

export interface PlanVisitInput {
  name: string;
  phone: string;
  email: string;
  preferredTime: string;
  partySize: string;
  notes: string;
}

export type FieldErrors = Partial<Record<keyof PlanVisitInput, string>>;

/** Control characters have no business in a visit request, and they are how
 *  markup and header injection gets smuggled through a form. */
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/g;
const CONTROL_CHARS_KEEPING_NEWLINES =
  /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

/** Collapse a single-line field down to plain, safe text. */
export function sanitizeLine(value: string): string {
  return value.replace(CONTROL_CHARS, " ").replace(/\s+/g, " ").trim();
}

/** Same, but for the note box, where real line breaks are worth keeping. */
export function sanitizeBlock(value: string): string {
  return value
    .replace(CONTROL_CHARS_KEEPING_NEWLINES, " ")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Spam aimed at a church form is almost always a link drop. A family planning
 *  a Sunday visit never needs to send one. */
export function containsLink(value: string): boolean {
  const v = value.toLowerCase();
  if (/(https?:\/\/|www\.)/.test(v)) return true;
  if (/\[url[=\]]|\[link[=\]]|<a\s/.test(v)) return true;
  if (
    /\b[a-z0-9-]+\.(com|net|org|ru|cn|xyz|top|info|biz|io|shop|club|online|site)\b/.test(
      v,
    )
  ) {
    return true;
  }
  return false;
}

export function hasUnexpectedFields(raw: Record<string, unknown>): string[] {
  const allowed = new Set<string>(ALLOWED_FIELDS);
  return Object.keys(raw).filter((k) => !allowed.has(k));
}

function looksLikeAName(value: string): boolean {
  // At least two letters, and not a wall of digits or symbols.
  const letters = value.replace(/[^\p{L}]/gu, "").length;
  return letters >= 2 && letters >= value.length / 2;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@<>,;:"']+@[^\s@<>,;:"']+\.[a-z]{2,}$/i.test(value);
}

export interface ValidationResult {
  data: PlanVisitInput | null;
  errors: FieldErrors;
}

export function validatePlanVisit(
  raw: Record<string, unknown>,
): ValidationResult {
  const errors: FieldErrors = {};

  const name = sanitizeLine(String(raw.name ?? ""));
  const phone = sanitizeLine(String(raw.phone ?? ""));
  const email = sanitizeLine(String(raw.email ?? ""));
  const preferredTime = sanitizeLine(String(raw.preferredTime ?? ""));
  const partySize = sanitizeLine(String(raw.partySize ?? ""));
  const notes = sanitizeBlock(String(raw.notes ?? ""));

  if (!name) {
    errors.name = "Please tell us your name.";
  } else if (name.length > LIMITS.name) {
    errors.name = "That name is longer than we can accept.";
  } else if (!looksLikeAName(name) || containsLink(name)) {
    errors.name = "Please tell us your name.";
  }

  // Either one will do. Some folks would rather not hand over a phone number,
  // and a guest who gives neither can't be answered at all.
  const digits = phone.replace(/[^0-9]/g, "");
  const phoneGiven = digits.length > 0;
  const emailGiven = email.length > 0;

  if (!phoneGiven && !emailGiven) {
    errors.phone = "Please leave a phone number or an email so we can reply.";
  }
  if (
    phoneGiven &&
    (digits.length < 7 || digits.length > 15 || phone.length > LIMITS.phone)
  ) {
    errors.phone = "Please check that phone number.";
  }
  if (emailGiven && (email.length > LIMITS.email || !isValidEmail(email))) {
    errors.email = "Please check that email address.";
  }

  if (preferredTime && !SERVICE_OPTIONS.includes(preferredTime)) {
    errors.preferredTime = "Please choose one of the listed services.";
  }

  if (partySize.length > LIMITS.partySize || containsLink(partySize)) {
    errors.partySize = "Please shorten that a little.";
  }

  if (notes.length > LIMITS.notes) {
    errors.notes = "Please shorten that note a little.";
  } else if (notes && containsLink(notes)) {
    errors.notes = "Please leave web links out of your note.";
  }

  if (Object.keys(errors).length > 0) return { data: null, errors };

  return {
    data: { name, phone, email, preferredTime, partySize, notes },
    errors: {},
  };
}

/** True when the submission is bot-shaped and should be silently swallowed —
 *  we answer with a cheerful success so the bot learns nothing. */
export function looksLikeBot(raw: Record<string, unknown>): boolean {
  if (String(raw.website ?? "").trim()) return true;
  if (raw.botcheck) return true;

  // Our own form always reports how long it was on screen. A missing or
  // instant value means this did not come from a person using the page.
  const elapsed = Number(raw.elapsedMs);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return true;

  return false;
}

/** Whichever way of replying goes in the post's own "Contact" line. The chat
 *  backend prints that line for us, so the body below must not repeat it. */
export function primaryContact(data: PlanVisitInput): string {
  return data.phone || data.email;
}

/** The message body that lands in Slack. Kept here so its shape can be tested
 *  without posting anything to the church's channel. */
export function formatForSlack(data: PlanVisitInput): string {
  // Only the contact detail the header line didn't already show.
  const alsoReachableAt = data.phone && data.email ? `*Email:* ${data.email}` : null;

  const lines = [
    `*Coming to:* ${data.preferredTime || "They did not say"}`,
    data.partySize ? `*Who is coming:* ${data.partySize}` : null,
    alsoReachableAt,
  ].filter((line): line is string => line !== null);

  if (data.notes) lines.push("", data.notes);
  lines.push("", `_Plan a Visit form · ${site.name} website_`);
  return lines.join("\n");
}
