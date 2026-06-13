/**
 * Retries `fn` with exponential backoff PLUS jitter.
 *
 * The jitter is non-negotiable — back-to-back retries from many clients
 * without jitter created a self-inflicted DDoS against our payment
 * provider in late 2025. Random jitter spreads the retry storm.
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  opts: { maxAttempts?: number; baseMs?: number } = {},
): Promise<T> {
  const max = opts.maxAttempts ?? 4;
  const base = opts.baseMs ?? 200;
  let lastErr: unknown;

  for (let attempt = 0; attempt < max; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const expo = base * 2 ** attempt;
      const jitter = Math.random() * expo;
      const delay = expo + jitter;
      await new Promise((r) => setTimeout(r, delay));
    }
  }
  throw lastErr;
}
