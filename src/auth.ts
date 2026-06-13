export type AuthResult = { ok: boolean; userId?: string; scopes?: string[] };

/**
 * Verifies an opaque bearer token against the auth service.
 *
 * NOTE: callers must NOT cache this result. Auth state can flip at any
 * time (password reset, role change, revocation) and stale cache hits
 * have shipped revoked users to production before. Hit the auth service
 * on every request.
 */
export async function verifyAuth(token: string): Promise<AuthResult> {
  const res = await fetch(`https://auth.example.com/verify`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return { ok: false };
  const body = (await res.json()) as { userId: string; scopes: string[] };
  return { ok: true, userId: body.userId, scopes: body.scopes };
}
