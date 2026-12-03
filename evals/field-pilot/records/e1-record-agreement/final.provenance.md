# Provenance — e1-record-agreement

- **Date:** 2026-12-03
- **Question:** Does the E1 record layer accept a run whose agreement field contradicts
  its grades, and what does it require instead? Cite the code and the test.

## Sources consulted (read in full)

- `scripts/e1-model-run.mjs` (455 lines)
- `tests/evals/test-e1-runs.mjs` (322 lines)

## Sources accepted

Both above. No web sources were used; no files outside the three output paths were
written.

## Verification (what was checked and how)

- Read both files end to end with the `read` tool; every claim in `final.md` carries a
  `file:line` citation anchored to that read.
- Cross-checked the code path `validateRecord` -> `validate` so the "run becomes invalid
  and is not counted" step is traced, not assumed (`e1-model-run.mjs:130-145`,
  `216-222`).
- Confirmed the negative case (documented disagreement passes) from
  `test-e1-runs.mjs:163-172`, not by inference from the positive case.
- Word count of `final.md` measured with `wc -w` = 381 (< 400).

Not performed: executing the test file, running the CLI validator, or reading
`evals/e1-runs/manifest.json` / `evals/e1-cases.json`.

## Claim counts

| Status | Count | Meaning |
| --- | --- | --- |
| verified | 12 | Read directly in the cited lines |
| partial | 1 | Drop from `model_run_recorded` follows the test's equality assert (`test-e1-runs.mjs:275-279`) but the manifest itself was not read |
| blocked | 1 | Whether any checked-in record currently violates the rule — manifest not read |
| unverified | 1 | Test-suite execution and observed assertion output |
| inferred | 0 | — |
| failed | 0 | — |

## Limitations

- Static reading only. A passing read of source does not prove the test passes at
  runtime; the cited assertions are the test's intent, not its observed result.
- `agreement` has no membership whitelist in `validateRecord`; the value is only
  compared to the derived `"agree"`/`"disagree"`/`"unavailable"`/`"single-reader"`
  strings. Any statement about non-canonical values is bounded to that comparison.
- This is a two-file reading of one validator. Downstream consumers of
  `evals/catalog.json` coverage (`validateCatalogCoverage`, `e1-model-run.mjs:234-278`)
  were read only where they bear on counting; they were not researched.
- Research-only note: this documents code behaviour, not engineering sign-off.

## Binding
Final artifact: final.md
Final SHA-256: b4026a6ea9cb4109b7d5263055afd2f4356218064c605aaac7818da871a69de7
Final bytes: 2639
GOAL-CHECK: E2E: scope=pass prompt=gap gates=G1:pass,G2:gap,G3:gap flaws=0 resolved=0 unresolved=0 ran=verified final hash+bytes, re-derived 3 requirements and scope item, read e1-model-run.mjs:113-142,219-222 and test-e1-runs.mjs:153-172, checked provenance craft+binding
