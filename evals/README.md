# Vitruvius Evaluation Pilot

This directory contains the bounded E1/C1 evaluation slice. It is intentionally
separate from the verifier benchmark: E1 checks fixture-linked skill contracts,
while C1 checks a small fixed research suite.

## E1 pilot

`catalog.json` covers four fixture-backed priority skills:

- `engineering-research`
- `habit`
- `proposal`
- `verifier`

Each case has a positive trigger, an owner-labeled negative trigger, a retained
runtime fixture/test path, and source-backed expectations. This is a pilot, not
a claim that all 25 skills have behavioral coverage.

Deterministic checks:

```bash
npm run test:evals
node tests/routing/eval-routing.mjs
```

The routing test reports the existing baseline separately from E1 top-k and
owner-negative results. Model calls are never made by these checks.

### Two artifacts, two questions

`catalog.json` and the run layer answer different questions and both stay:

- **`catalog.json` (deterministic pilot)** — trigger routing (`top_k`,
  owner-negative prompts) plus a marker a fixture-backed test must print. It
  runs in `npm test` and never calls a model.
- **`e1-cases.json` + `e1-runs/` (behavioral run layer)** — a blind dispatch
  prompt per skill with **three runs** (majority-of-N): a hashed answer and a
  blind grade per run, plus a lead grade and a second independent grade on run
  1. Runs 2–3 are `single-reader` on purpose — the lead grade audits run 1 and
  a second lead read of every run adds cost, not independence. A skill changed
  after triage gets a fresh three-run batch; the superseded runs stay in the
  manifest and the rate report uses the recorded run count as its denominator.
  Evidence about model behavior, validated fail-closed by
  `scripts/e1-model-run.mjs`; it never runs in `npm test`.

### Dispatch preconditions

A run must dispatch the case prompt unchanged (`node scripts/e1-model-run.mjs
--prompt <skill>`) against the skill version under test. Hosts load skills from
their install root, not from `skills/` in the working tree, so refresh the
install before dispatching:

```bash
node installer/install.mjs --global --host <host> --scope full --force
```

Confirm the installed `SKILL.md` carries the same `metadata.version` as the
working tree. A run against a stale install measures the old skill; discard it
rather than recording it as evidence about the change.

### Grading and regrading

The canonical grader instruction is `e1-runs/grader-prompt.md`: strict,
answer-only, quote-or-fail. A host (or a human) dispatches it with
`node scripts/e1-model-run.mjs --grader-prompt <skill> [--run <id>]`, which
prints the case, both paths, and the output shape. `--regrade <skill>` is the
same prompt for an already-recorded run — editing a case expectation means a
regrade, not a new model run.

A skill can appear in both for different reasons, so deleting one file because
the other exists would remove a question, not a duplicate. The model-run count
in `skills/e1-suite-manifest.json` is derived from `e1-runs/manifest.json`, not
from either case file: designing a case is not running it.

## C1 pilot

`cases/local-evidence-suite.json` defines three local-only cases:

1. `supported-evidence` → expected `verified`
2. `unavailable-source` → expected `blocked`
3. `conflicting-evidence` → expected `partial`

Each case pins its fixture tree by SHA-256. A result must retain a final artifact,
an adjacent provenance sidecar, artifact hashes/byte counts, a fresh subagent
session identifier, a research status, and a complete expectation grade. Missing
host cost is recorded as `null` with `cost_status: unavailable`; it is never
invented.

Validate the suite contract and retained result bundle:

```bash
node tests/evals/test-fixed-case.mjs
node scripts/fixed-case.mjs case evals/cases/local-evidence-suite.json
node scripts/fixed-case.mjs results evals/results/manifest.json evals/results
```

The three subagent runs are on-demand evidence, not part of `npm test`. The
current pilot is not cross-host certification, a majority-of-three benchmark,
or proof of model quality.

## V1 field pilot

V1 is the real-question pilot layer. It is separate from C1 because C1 proves
local artifact contracts, while V1 records source access, final/provenance
pairing, verifier/GOAL-CHECK evidence, user corrections, and decision outcome
for actual engineering questions.

The format is documented in `evals/field-pilot/README.md` and validated with
`node scripts/field-pilot-contract.mjs <record.json>`. The checked-in template
is intentionally incomplete; no pilot result is claimed until a real record
retains the source bytes or an honest blocked reason and all artifact hashes.

## Baseline comparison

`evals/baseline/` is the comparative layer: ten fixed questions run under
`with-vitruvius` and `baseline` (plain prompt), scored on read-vs-recalled
sources, citation accuracy, and fabricated references. Records use the
`vitruvius-baseline.v1` schema; `node scripts/baseline-scoring.mjs
evals/baseline/results` validates them fail-closed and prints the comparison.
The case set, contract, and scorer are proven by
`tests/baseline/test-baseline.mjs`. One pilot case is recorded end to end
(`baseline/results/RESULTS.md`), but its baseline ran inside the Vitruvius
harness and is flagged `shared-harness`: a procedure check, not a comparison
result. A valid comparison needs an isolated baseline runner or a host tool
trace — see [baseline/README.md](baseline/README.md).
