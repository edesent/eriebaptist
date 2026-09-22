// Best-effort, in-memory rate limiter shared by the site's forms.
//
// LIMITATION, stated plainly: this site runs on Vercel, where serverless
// functions do not share memory and can be recycled at any moment. This only
// slows down rapid-fire abuse that happens to hit the same warm instance. It
// is a speed bump, not a wall. If spam ever becomes a real problem here, move
// this to a durable store (Vercel KV / Upstash). The chat backend applies its
// own 5-per-IP-per-10-minutes limit behind us, which is the real floor.

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_HITS = 5;

/** True when this key (usually an IP) has gone over the limit. */
export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  hits.set(key, timestamps);

  // Opportunistic cleanup so the map can't grow forever on a long-lived instance.
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }

  return timestamps.length > MAX_HITS;
}

export function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

/** Test seam — lets the unit tests start from a clean slate. */
export function __resetRateLimit() {
  hits.clear();
}
