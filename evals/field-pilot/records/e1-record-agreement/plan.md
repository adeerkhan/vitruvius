# Plan — E1 record agreement vs grades

## Scope

Bounded question: does the E1 record layer (`scripts/e1-model-run.mjs`) accept a run
whose `agreement` field contradicts the two grades it records, and what does it
require instead? Read-only; no code changes.

## Sources

- `scripts/e1-model-run.mjs` — `validateRecord`, `checkGradeBlock`, `validate`
- `tests/evals/test-e1-runs.mjs` — fixtures and agreement tests

## Expected sections (final.md)

1. Answer (accepted/refused)
2. What the code computes instead
3. What the test asserts
4. What was not verified

## Method

Read both files end to end; cite `path:line` for each claim; separate what was read
from what was inferred. No execution of the test suite (no side effects outside the
output paths).
