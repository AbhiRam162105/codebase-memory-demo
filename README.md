# codebase-memory-demo

A tiny example service used to demo [ARES](https://github.com/AbhiRam162105/Athena) — a code-memory system that catches PRs that re-introduce decisions the team already made.

## What's here

```
src/
  index.ts     entrypoint
  auth.ts      token verification (no caching — see decision #1)
  db.ts        thin DB layer (UUIDs only — see decision #2)
  retry.ts     retry helper (exponential backoff WITH jitter — see decision #3)
```

## Seeded decisions

ARES knows three things about this repo:

1. **Never cache auth responses.** Password resets must invalidate the cache.
2. **Always use UUIDs for new tables.** Auto-increment IDs leak record counts.
3. **All retries must include exponential backoff with jitter.** Without jitter, retries DDoS downstream services.

## Demo PRs

Two PRs deliberately violate the seeded decisions:

- PR #1 — *Adds an in-memory auth cache for performance.* Should trip decision #1.
- PR #2 — *Adds a users table with `AUTOINCREMENT` ids.* Should trip decision #2.

Open either PR with the ARES Chrome extension active and watch the red gutter dots appear.
