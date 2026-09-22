// Best-effort duplicate-submission guard.
//
// Same caveat as rateLimit.ts: process memory only. That is enough to swallow
// an impatient double-click or a browser retry on the same warm instance, and
// it is not a cross-instance guarantee. The cost of being wrong is small — the
// church gets the same request twice — so a durable store isn't worth it yet.

const seen = new Map<string, { result: unknown; expiresAt: number }>();
const TTL_MS = 15 * 60 * 1000;

export function rememberResult(idempotencyKey: string, result: unknown) {
  seen.set(idempotencyKey, { result, expiresAt: Date.now() + TTL_MS });
  if (seen.size > 5000) {
    const now = Date.now();
    for (const [k, v] of seen) {
      if (v.expiresAt < now) seen.delete(k);
    }
  }
}

export function getRememberedResult(idempotencyKey: string): unknown | undefined {
  const entry = seen.get(idempotencyKey);
  if (!entry) return undefined;
  if (entry.expiresAt < Date.now()) {
    seen.delete(idempotencyKey);
    return undefined;
  }
  return entry.result;
}
