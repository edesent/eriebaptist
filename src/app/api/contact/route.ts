import { NextResponse } from "next/server";
import { site } from "@/lib/site";

/**
 * Relays the contact form into the church's Slack channel through the
 * website-chat backend. Set CHAT_API_KEY in the Vercel project to switch it on
 * (see "Going live" in README.md). Until then the form tells visitors to call.
 */
const ENDPOINT = "https://slackwebsitechat.vercel.app/api/chat/contact-form";

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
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
