# Audit: retry policy — spec vs implementation

**Spec:** "retry up to 3 times"
**Code:** `const MAX_RETRIES = 5; for (let i = 0; i < MAX_RETRIES; i++) { attempt(); }`
**Verdict:** MISMATCH — wrong bound, and "up to" is unimplemented.

## Finding 1 — Five attempts, not three (high)

`i` runs `0..4` while `i < 5`, so `attempt()` is called exactly **five** times; every iteration
is an attempt.

"Retry up to 3 times" is ambiguous, and the code misses under both readings:

| Reading | Required `attempt()` calls | Actual |
|---|---|---|
| 3 retries after the first attempt | 1 + 3 = 4 | 5 |
| 3 attempts total | 3 | 5 |

`MAX_RETRIES` is also misnamed: it bounds attempts, and retries = iterations − 1 = 4. Confirm the
intended reading with the spec owner; the fix can overshoot otherwise.

## Finding 2 — No early exit, no failure handling (high)

"Up to" implies stop-on-success with a cap. The loop never inspects `attempt()`'s result and has
no `break`, so it always spends the full budget — a success on attempt 1 is repeated four more
times, duplicating side effects if `attempt()` is not idempotent.

If failure is signalled by throwing, the exception leaves the `for` body and **zero** retries
occur. Real behaviour is 5 or 0, never "up to 3".

## Reproduction

A counting stub that returns success still sees 5 calls, not 3. A stub that throws on attempt 1
never reaches attempt 2.

## Fix

```js
const MAX_ATTEMPTS = 3;               // or 2 retries + 1 initial, per Finding 1
for (let i = 0; i < MAX_ATTEMPTS; i++) {
  try { return attempt(); } catch (e) { if (i === MAX_ATTEMPTS - 1) throw e; }
}
```

Unspecified, not defects: no backoff, deadline, or attempt logging.

## Sources

- Spec: one-line requirement quoted above; no document, section, or owner supplied.
- Code: inline snippet only; no path or commit, so it could not be checked in place.

**Status:** verified against the quoted snippet alone. Research-only — not a sign-off.