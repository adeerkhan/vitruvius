# Does the E1 record layer accept an `agreement` that contradicts its grades?

## Answer

No. When a run carries both a lead `grade` and a `blind_grade`, the layer recomputes
the agreement from the two graded expectation lists and rejects any `agreement`
value that differs.

The computation is in `validateRecord` (`scripts/e1-model-run.mjs:130-139`): it builds
`lead` and `blind` maps of `id -> passed` (131-132), collects ids whose `passed`
differs (133), and sets `expectedAgreement = disagreed.length === 0 ? "agree" : "disagree"`
(134). If `run.agreement !== expectedAgreement` it pushes a problem naming the
expected value and the disagreed ids (135-139). There is no branch that trusts the
recorded field.

## What it requires instead

- `agreement` must equal the derived `"agree"` / `"disagree"` (134-139).
- A derived disagreement (`disagreed.length > 0`) additionally requires a non-empty
  `disagreement_note` naming the ids (`scripts/e1-model-run.mjs:140-142`).
- When the blind grade is `ERROR`, `agreement` must be `"unavailable"` and a note must
  say the run was retained (`113-121`).
- When there is no lead grade (blind-only run), `agreement` must be `"single-reader"`
  (`122-129`).

Any problem makes the run invalid: `validate` counts a run as a record only when its
problem list is empty (`216-222`), so a contradictory `agreement` also drops the run
from the derived `model_run_recorded` count (the derivation is described at `6-8`).

## The test

`tests/evals/test-e1-runs.mjs:153-161` ("Agreement must match the two grades") flips
one blind expectation to `passed: false` and sets `blind_grade.status = "PARTIAL"`
while leaving `agreement: "agree"`. It asserts a problem matching
`/agreement "agree" does not match/` (159) and a problem matching `/needs a note/`
(160) — proving both the mismatch and the missing `disagreement_note` are caught.

The companion case `163-172` sets `agreement: "disagree"` plus
`disagreement_note: "E1"` and asserts zero problems (171), so the layer accepts a
disagreement that is honestly recorded, not one that is contradicted.

## What was not verified

- I did not run `node tests/evals/test-e1-runs.mjs`; the assertion behaviour above is
  read from source, not observed output.
- I did not inspect the checked-in `evals/e1-runs/manifest.json`, so I make no claim
  about whether any real record currently violates this rule.
- `agreement` values outside `{agree, disagree, single-reader, unavailable}` are only
  rejected indirectly (they cannot equal a derived value); I did not test a case where
  the derived value is also non-canonical — the code has no such branch.
