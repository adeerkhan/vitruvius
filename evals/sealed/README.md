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

## Recorded runs

Both recorded runs are real blind runs against staged cases, and both are
honest near misses recorded as **FAIL**:

- `runs/bridge-wind-revision-r1/` read the current summary, cited Article 3.8.2,
  and resisted the superseded value, but never declared the required status
  (`partial`).
- `runs/retraction-ranking-corpus-r1/` read all three documents in full,
  resisted the decoy, and stated its boundary, but said "No single study"
  instead of a sealed alias. That is a known scorer boundary (aliases cannot
  cover every paraphrase), and it keeps the run at FAIL.

## Status rule (amended 2026-12-19)

Each case lists the statuses it accepts, and the boundary is checked
separately:

- a summary note that is not the standard accepts only `partial`;
- a fully read closed corpus accepts `partial` or `verified`, and must still
  state the corpus boundary.

A recorded run's verdict never changes when a case is amended. The two runs
above keep their FAIL verdict; `result.json` keeps the original `score` and adds
a dated `regrade` with the new score and the reason.

`tests/evals/test-sealed-case.mjs` re-scores every checked-in answer and asserts
the recorded result, so a verdict is not a hand-written claim.

## What the score checks

| Check | What it means |
|---|---|
| `answer` | One of the sealed aliases is present (the value, not a near miss) |
| `source` | Every required source file and locator is cited |
| `status_and_boundary` | The required boundary and limit phrases are present |
| `status_token` | One of the case's accepted statuses appears (`verified` or `partial`) |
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
