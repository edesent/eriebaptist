import { NextResponse } from "next/server";
import { getClientKey, isRateLimited } from "@/lib/formGuard/rateLimit";
import { site } from "@/lib/site";

/**
 * Relays the contact form into the church's Slack channel through the
 * website-chat backend. Set CHAT_API_KEY in the Vercel project to switch it on
 * (see "Going live" in README.md). Until then the form tells visitors to call.
 */
const ENDPOINT = "https://slackwebsitechat.vercel.app/api/chat/contact-form";

// The rate limiter keeps its counts in memory, so this must not run on the edge.
export const runtime = "nodejs";

const MAX_BODY_BYTES = 12_000;

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? "0") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "That message is longer than we can accept." },
      { status: 413 },
    );
  }

  // Namespaced so a contact message and a visit request don't share a budget.
  if (isRateLimited(`contact:${getClientKey(request)}`)) {
    return NextResponse.json(
      {
        error: `That is a few more than we can take at once. Please wait a little and try again, or call ${site.phone}.`,
      },
      { status: 429 },
    );
  }

  let payload: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "That message is longer than we can accept." },
        { status: 413 },
      );
    }
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("not an object");
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  const name = String(payload.name ?? "").trim();
  const contact = String(payload.contact ?? "").trim();
  const message = String(payload.message ?? "").trim();
  const topic = String(payload.topic ?? "General").trim();
  const honeypot = String(payload.website ?? "").trim();

  // Bots fill in every field they find; a real visitor never sees this one.
  if (honeypot) return NextResponse.json({ ok: true });

  if (!name || !contact || message.length < 4) {
    return NextResponse.json(
      { error: "Please give us your name, a way to reach you, and a note." },
      { status: 422 },
    );
  }

  const apiKey = process.env.CHAT_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error: `Our message form is not switched on yet. Please call the church at ${site.phone} or send us a note on Facebook and we will get right back to you.`,
      },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        apiKey,
        subject: `Website: ${topic}`,
        name,
        contact,
        message: [`*${topic}*`, "", message].join("\n"),
      }),
    });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
  } catch {
    return NextResponse.json(
      { error: `Something went wrong sending that. Please call us at ${site.phone}.` },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
