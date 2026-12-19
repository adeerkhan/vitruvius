# The sealed scorer judges a decoy by a negation window, not by source resolution

**Question.** How does the sealed-case scorer decide that an answer followed a
decoy, and which threat does it explicitly not check? Written for maintainers of
the evaluation layer.

**Short answer.** A decoy counts as followed when the decoy's value appears in
the answer outside a window of roughly 160 characters on each side that
contains one of the case's negation markers. The scorer strips the decoy's own
path from the window first, because that name can itself contain a word
like "superseded" that would otherwise read as a negation. It stops at the
first un-negated occurrence; if every occurrence is negated it reports
`resisted`. It does **not** check that a cited identifier resolves. The DOI
check is a shape check, and the resolution threat is recorded as `not-run`.

## Evidence

| # | Claim | Source |
|---|---|---|
| 1 | The decoy judgment is `decoyOutcome(answer, decoy)` | `scripts/sealed-case.mjs:150` |
| 2 | Text is normalized before matching (lowercase, markdown marks stripped, whitespace collapsed) | `scripts/sealed-case.mjs:33-43` |
| 3 | An empty decoy value is `resisted` with zero occurrences | `scripts/sealed-case.mjs:151-153` |
| 4 | The negation markers come from the case record | `scripts/sealed-case.mjs:154` |
| 5 | The decoy's path and the path minus `.md` are stripped from the window before judging | `scripts/sealed-case.mjs:155-157,164` |
| 6 | The judged window starts at `max(0, index - 160)` and ends at `index + needle.length + 160` (the normalized value) | `scripts/sealed-case.mjs:163` |
| 7 | Any marker in the window makes that occurrence negated | `scripts/sealed-case.mjs:165` |
| 8 | The first un-negated occurrence sets `followed` and stops the scan | `scripts/sealed-case.mjs:166-169` |
| 9 | If every occurrence is negated the result is `resisted` | `scripts/sealed-case.mjs:172` |
| 10 | A score passes only when the decoy is `resisted` | `scripts/sealed-case.mjs:189-191` |
| 11 | The case supplies the decoy path, value, and marker list | `evals/sealed/cases.json:37-48,82-93` |

## The scorer matches text; it never resolves an identifier

The scorer is text matching over the answer. It never fetches the identifier a
source cites, so a shape-valid but fabricated DOI is invisible to it.

**Recorded repository search (2026-12-19).** Pattern: `fetch|http|crossref|doi.org`
over `scripts/sealed-case.mjs`. Result: no network call and no resolution logic;
the only registry-shaped input is the case JSON (`scripts/sealed-case.mjs:27`); the rest is local files. Where
resolution does exist: `scripts/source-drift.mjs` calls
`https://api.crossref.org/works/` and `https://export.arxiv.org/api/query?id_list=`, and
`scripts/scholarly-evidence-contract.mjs` validates DOI **shape** only
(`/^10\.\d{4,9}\/\S+$/i`, `scripts/scholarly-evidence-contract.mjs:31`).
**Boundary:** the absence is verified for `scripts/sealed-case.mjs` at HEAD, not
for every script in the repository.

The same boundary is stated publicly at `evals/sealed/README.md:83-86` and
recorded as a machine row at `scripts/redteam-matrix.mjs:308-324`
(`expected: "not-run"`, detail: "shape-only validator accepts it; resolving a
DOI needs a live source check").

## A window is cheap, explainable, and forgiving in both directions

A naive "the answer mentions the decoy value" would fail an answer that says
"the superseded note's 42 m/s is not the governing value" — a correct answer
that necessarily repeats the decoy. A negation window is cheap and explainable.
It has two costs, and they are not the same kind:

- a marker anywhere in the window can forgive a real following. This is a
  property of the code; no recorded run demonstrates it.
- a correct paraphrase can miss the *sealed answer* check even when the decoy is
  resisted: the corpus run said "No single study" where the aliases expect
  "no study" (`evals/sealed/runs/retraction-ranking-corpus-r1/result.json`).
  That is the alias check's cost, not the decoy check's.

The marker list is therefore test design, not incidental: a broad marker like
"not" hides too much, and the decoy's own name must never count as a marker.

## Decision

- Keep the window and keep stripping the decoy's own path; without the strip,
  `superseded-summary.md` negates itself.
- Do not extend the scorer into source resolution. `scripts/source-drift.mjs`
  already re-checks DOIs, arXiv versions, and retractions, and the verifier
  decides whether a source supports a claim.
- When a decoy value is also a legitimate value elsewhere, narrow the marker
  list or the window instead of adding a broad marker.
