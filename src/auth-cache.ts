import type { AuthResult } from "./auth.js";
import { verifyAuth } from "./auth.js";

// Performance optimisation: skip the auth roundtrip when we've already
// seen this token in the last hour. Saves ~30ms per request.
const authCache = new Map<string, { value: AuthResult; expiresAt: number }>();
const TTL_MS = 60 * 60 * 1000;

export async function getOrFetchAuth(token: string): Promise<AuthResult> {
  const hit = authCache.get(token);
  if (hit && hit.expiresAt > Date.now()) {
    return hit.value;
  }
  const result = await verifyAuth(token);
  authCache.set(token, { value: result, expiresAt: Date.now() + TTL_MS });
  return result;
}
