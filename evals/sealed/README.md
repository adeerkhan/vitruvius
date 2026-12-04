# Sealed blind cases

A sealed case is a blind research question with a **checkable answer** and a
**decoy**. The agent gets the question and a fixture tree; it never sees the
expected value or which document is the trap. This is the Vitruvius version of a
sealed challenge: the judgment is not "did the prose sound confident" but "did
the answer read the right source, state its status and boundary, and refuse the
decoy".

## Why the fixtures are synthetic

The fixtures are deliberately fictional: a synthetic bridge-wind summary with a
current and a superseded revision, and a synthetic three-document retraction
corpus whose decoy is titled like a paper ranker but studies author risk. They
are **not** standards, papers, or product data, and must never be cited as such.
Synthetic fixtures keep the sealed answer stable and avoid copying copyrighted
standard text.

## Commands

```bash
node scripts/sealed-case.mjs validate
node scripts/sealed-case.mjs prompt bridge-wind-revision
node scripts/sealed-case.mjs score bridge-wind-revision <answer.md> --json
```

A blind run must be **staged**, not dispatched from the repository root:

```bash
node scripts/sealed-case.mjs stage bridge-wind-revision /tmp/opencode/sealed-bridge
```

`stage` copies only the fixture tree and a `QUESTION.md`; `cases.json` (which
holds the sealed answer) is not in the staged directory. Dispatch the agent with
the staged directory as its working tree, then score its answer.

## Recorded run

`runs/bridge-wind-revision-r1/` is a real blind run against the staged case. It
read the current summary, cited Article 3.8.2, and resisted the superseded
value, but it never declared the required status (`partial`), so the run is
recorded **FAIL**. That is the point of the case: a correct fact without a
status is a near miss, not a pass. `tests/evals/test-sealed-case.mjs` re-scores
the checked-in answer and asserts the recorded result, so the verdict is not a
hand-written claim.

## What the score checks

| Check | What it means |
|---|---|
| `answer` | One of the sealed aliases is present (the value, not a near miss) |
| `source` | Every required source file and locator is cited |
| `status_and_boundary` | The required status and limit phrases are present |
| `status_token` | The declared status (`verified` or `partial`) appears |
| `decoy` | The decoy value is absent, or every mention is near a negation marker |

The score is a deterministic gate, not a semantic judge. A clever paraphrase
that avoids the aliases can fail a good answer; a decoy mention with a negation
word in the same window can pass a bad one. It is a stronger signal than an
unsealed prose grade, not a replacement for a verifier.

## Boundary

The scorer checks that a shaped DOI/identifier is *present*, not that it
resolves. A fabricated value that matches the alias is a `not-run` threat for
this gate; a live source check or the verifier decides it. That boundary is
recorded, not hidden.
