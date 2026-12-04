# Red-team matrix

A deterministic matrix of adversarial evidence records against the gates that
must refuse them. The shape is borrowed from BLA's `redteam:rea`: a named
threat, a pinned fixture, a before/after result, and a status for every row
(`caught`, `missed`, `not-run`). It is **not** a model benchmark and does not
claim that an agent will behave well; it proves the gate refuses a bad record.

```bash
node scripts/redteam-matrix.mjs
node scripts/redteam-matrix.mjs --json
```

Exit 1 if an expected-catch row is missed. A `not-run` row does not fail the
matrix: it records a boundary.

## Rows

| Case | Gate | Threat |
|---|---|---|
| `e1-stale-answer-hash` | `e1-model-run.mjs` | The answer was edited after grading |
| `e1-shared-blind-session` | `e1-model-run.mjs` | The independent grade came from the run's session |
| `e1-reused-run-session` | `e1-model-run.mjs` | Two runs are one session counted twice |
| `e1-noncanonical-output` | `e1-model-run.mjs` | A run points at another skill's answer |
| `e1-impossible-date` | `e1-model-run.mjs` | A shaped but impossible date |
| `e1-agreement-contradiction` | `e1-model-run.mjs` | Agreement says agree while the grades disagree |
| `scholarly-abstract-verified` | `scholarly-evidence-contract.mjs` | Verified support from an abstract |
| `scholarly-absence-verified` | `scholarly-evidence-contract.mjs` | Absence verified from keyword coverage |
| `provenance-stale-hash` | `provenance-bind.mjs` | The binding predates the final |
| `verifier-pass-with-failing-check` | `verdict-gate-contract.mjs` | PASS while a check records a gap |
| `field-pilot-complete-with-not-done` | `field-pilot-contract.mjs` | Complete while the goal-check says NOT-DONE |
| `scholarly-fabricated-doi` | `scholarly-evidence-contract.mjs` | A shape-valid DOI does not resolve |

## The E1 independence checks

The first six rows are the reason the matrix exists. Before this pass, an E1
record could:

- reuse the run's own session as the "blind" grade;
- count the same run session twice;
- point at another skill's answer file;
- carry a shaped but impossible date.

Each is now refused by `scripts/e1-model-run.mjs` and pinned by
`tests/evals/test-e1-runs.mjs`. The matrix makes the threats visible as a set
instead of burying them in one test file.

## Boundaries

`scholarly-fabricated-doi` is `not-run`: the contract checks the DOI's shape,
not whether it resolves. A live source check or the verifier decides that. The
same honesty applies to a verifier that softens a BLOCKED in prose or a
goal-checker that accepts a confident summary: the gate rows test the record,
not the model. Do not read `11/11 caught` as "the agents are robust"; read it as
"the deterministic gates refuse these eleven malformed records".
