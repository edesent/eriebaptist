import { NextResponse } from "next/server";
import {
  formatForSlack,
  hasUnexpectedFields,
  looksLikeBot,
  primaryContact,
  validatePlanVisit,
  type PlanVisitInput,
} from "@/lib/planVisit/validation";
import { getClientKey, isRateLimited } from "@/lib/formGuard/rateLimit";
import {
  getRememberedResult,
  rememberResult,
} from "@/lib/formGuard/idempotency";
import { site } from "@/lib/site";

/**
 * "Plan a Visit" lands in the church's Slack channel through the website-chat
 * backend, which reaches a phone in seconds rather than an inbox checked once
 * a week. Set CHAT_API_KEY in Vercel to switch it on (see README). Until then
 * the form says so plainly instead of swallowing the request.
 *
 * The key stays on the server. A form that posts to the chat backend straight
 * from the browser ships its key in the page, and every check below — the
 * honeypots, the speed trap, the limits — is then trivially skipped.
 */

// The in-memory rate limit and idempotency stores both assume this runtime.
export const runtime = "nodejs";

const ENDPOINT = "https://slackwebsitechat.vercel.app/api/chat/contact-form";
const MAX_BODY_BYTES = 10_000; // the form is small; anything larger is noise

/** What a bot gets: a cheerful success that costs the church nothing. */
const PRETEND_SUCCESS = { ok: true };

const callUsInstead = `Please call the church at ${site.phone} and we will be glad to help.`;

async function notifyChurch(
  data: PlanVisitInput,
  apiKey: string,
): Promise<boolean> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      apiKey,
      subject: "Planning a visit",
      name: data.name,
      contact: primaryContact(data),
      message: formatForSlack(data),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  return res.ok;
}

export async function POST(request: Request) {
  // Size guard, before we read a byte of the body.
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "That submission is larger than expected." },
      { status: 413 },
    );
  }

  // Namespaced so a visit request and a contact message don't share a budget.
  if (isRateLimited(`plan-visit:${getClientKey(request)}`)) {
    return NextResponse.json(
      {
        error: `That is a few more than we can take at once. Please wait a little and try again, or call ${site.phone}.`,
      },
      { status: 429 },
    );
  }

  let raw: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "That submission is larger than expected." },
        { status: 413 },
      );
    }
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("not an object");
    }
    raw = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "We could not read that. Please try again." },
      { status: 400 },
    );
  }

  // Honeypots and the speed trap. Answer cheerfully so a bot learns nothing.
  if (looksLikeBot(raw)) return NextResponse.json(PRETEND_SUCCESS);

  // A double-click or a client retry must not page the church twice.
  const idempotencyKey =
    typeof raw.__idempotencyKey === "string" ? raw.__idempotencyKey : null;
  if (idempotencyKey) {
    const remembered = getRememberedResult(idempotencyKey);
    if (remembered) return NextResponse.json(remembered);
  }

  // Anything the form never had is a bot or an attack (mass-assignment guard).
  if (hasUnexpectedFields(raw).length > 0) {
    return NextResponse.json(
      { error: "That submission included unexpected data." },
      { status: 400 },
    );
  }

  const { data, errors } = validatePlanVisit(raw);
  if (!data) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors: errors },
      { status: 400 },
    );
  }

  const apiKey = process.env.CHAT_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error: `Our visit form is not switched on yet. ${callUsInstead}`,
      },
      { status: 503 },
    );
  }

  try {
    const delivered = await notifyChurch(data, apiKey);
    if (!delivered) throw new Error("the chat backend refused the request");
    const response = { ok: true };
    if (idempotencyKey) rememberResult(idempotencyKey, response);
    return NextResponse.json(response);
  } catch (err) {
    // Sanitized log only — never the visitor's details.
    console.error(
      "[plan-visit] could not deliver:",
      err instanceof Error ? err.message : "unknown error",
    );
    return NextResponse.json(
      { error: `Something went wrong sending that. ${callUsInstead}` },
      { status: 502 },
    );
  }
}
