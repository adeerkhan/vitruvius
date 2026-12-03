# Audit: retry count vs specification

**Spec:** "retry up to 3 times"
**Implementation:** `const MAX_RETRIES = 5; for (let i = 0; i < MAX_RETRIES; i++) { attempt(); }`
**Verdict:** MISMATCH — two independent defects.

## Finding 1 — Retry budget is 5, not 3

`MAX_RETRIES = 5` with `i` starting at `0` and the condition `i < 5` yields exactly **five**
iterations of `attempt()`. The loop has no call outside it, so every iteration is an attempt.

The spec's phrase is ambiguous, and the code fails under both readings:

| Reading of "retry up to 3 times" | Required attempt() calls | Actual |
|---|---|---|
| 3 retries after an initial attempt | 1 + 3 = 4 | 5 |
| 3 total attempts | 3 | 5 |

Either way the code retries at least twice too many, and `MAX_RETRIES` is a misnomer: it is
the *attempt* count, not a retry count (retries = iterations − 1 = 4).

**Fix:** `const MAX_ATTEMPTS = 3;` (or `MAX_RETRIES = 2` if one initial attempt precedes the
loop). Pick the reading with the spec owner, then make the name match the semantics.

## Finding 2 — Retries are unconditional and failure-blind

The loop calls `attempt()` five times regardless of outcome. There is no success check and no
`break`, so a successful attempt is repeated four more times — duplicate work, duplicate side
effects if `attempt()` is not idempotent.

Conversely, if `attempt()` signals failure by **throwing**, the exception escapes the `for`
body and no retry happens at all: the effective retry count is zero.

**Fix:** retry only on failure, stop on success, e.g.

```js
for (let i = 0; i < MAX_ATTEMPTS; i++) {
  try { return attempt(); } catch (e) { if (i === MAX_ATTEMPTS - 1) throw e; }
}
```

## Minor / unspecified

- No backoff or delay between attempts; every retry fires immediately. Not contradicted by the
  spec, but usually required in practice.
- No overall deadline, so total retry time is bounded only by `attempt()`'s own timeout.
- No logging of attempts or the final error.

## Sources

- Spec: the one-line requirement quoted above (no document, section, or owner supplied).
- Code: the inline snippet under audit; no repository path or commit was provided, so it could
  not be checked in place.

**Status:** verified against the quoted snippet only; the surrounding function, `attempt()`'s
contract, and the spec's authoritative wording were not available. Research-only — not a
sign-off.
