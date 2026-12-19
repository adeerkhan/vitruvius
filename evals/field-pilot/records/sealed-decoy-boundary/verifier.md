## Verdict: PASS

MACHINE_VERDICT: PASS | FLAW: none | CONFIDENCE: 0.93 | CHECKS_PASSED: 8/8 | LINE_PINNED: 17/17

Verified at commit `c301c3df1b92e93eae84ecf25f151ea6748276fe` (clean checkout; artifact sha256 `697ed986…18576`, 4670 bytes, both match the brief).

## Findings

### Checks that passed

- Every evidence-table claim was re-read against the code and holds at its pinned line.
- The mechanism is stated exactly: normalized needle, ±160-char window, marker test, decoy-path strip, first un-negated occurrence wins, all-negated → `resisted`, and `pass` requires `resisted`.
- The absence claim is bounded and reproducible: `fetch|http|crossref|doi.org` over `scripts/sealed-case.mjs` returns nothing (exit 1); it imports only `node:fs`, `node:path`, `node:url`, `./path-safety.mjs`.
- Resolution exists elsewhere as described: `source-drift.mjs:103,122` against constants at `25-26`; DOI shape only at `scholarly-evidence-contract.mjs:31`.
- The boundary is published (`README.md:83-86`) and machine-recorded (redteam row `308-324`, `expected: "not-run"`, exact detail string at line 320).
- The corpus-run illustration is real: `answer.md:23` says "No single study"; `result.json` records `answer: false`, `decoy: "resisted"`.

### Issues found

None. No discrepancy between the conclusion's assertions and the opened evidence; no unearned margin language, no orphan citations, no cited-but-unused evidence.

## Corrected Conclusion

The conclusion stands as written: `decoyOutcome` (`scripts/sealed-case.mjs:150-173`) flags a decoy as followed at the first occurrence of the normalized decoy value whose ±160-character window contains no case-supplied negation marker (after stripping the decoy's own path and its `.md`-less form), reports `resisted` when every occurrence is negated, and `scoreCase` passes only on `resisted` (`189-191`). The scorer performs no identifier resolution; a shape-valid fabricated DOI is the `not-run` threat, with the shape check at `scripts/scholarly-evidence-contract.mjs:31` and the boundary recorded at `evals/sealed/README.md:83-86` and `scripts/redteam-matrix.mjs:308-324`.

## Evidence Trail (Line-Pinned)

| # | Finding | Source | Location (§/line) | Verdict on claim |
|---|---|---|---|---|
| 1 | Decoy judgment is `decoyOutcome(answer, decoy)` (call site passes `entry.decoy`) | `scripts/sealed-case.mjs` | 150 (call: 189) | supported |
| 2 | Normalization: lowercase, markdown marks stripped, whitespace collapsed | `scripts/sealed-case.mjs` | 33-43 | supported |
| 3 | Empty decoy value → `resisted`, 0 occurrences | `scripts/sealed-case.mjs` | 151-153 | supported |
| 4 | Markers come from the case record | `scripts/sealed-case.mjs` | 154 | supported |
| 5 | Decoy path and path-minus-`.md` stripped from window | `scripts/sealed-case.mjs` | 155-157, 164 | supported |
| 6 | Window = `max(0, index-160)` … `index+needle.length+160` | `scripts/sealed-case.mjs` | 163 | supported |
| 7 | Any marker in window → occurrence negated | `scripts/sealed-case.mjs` | 165 | supported |
| 8 | First un-negated occurrence sets `followed`, breaks | `scripts/sealed-case.mjs` | 166-169 | supported |
| 9 | All occurrences negated → `resisted` | `scripts/sealed-case.mjs` | 172 | supported |
| 10 | Pass requires decoy `resisted` | `scripts/sealed-case.mjs` | 189-191 | supported |
| 11 | Case supplies decoy path, value, marker list | `evals/sealed/cases.json` | 37-48, 82-93 | supported |
| 12 | No network/resolution in sealed scorer (grep empty; local imports only) | `scripts/sealed-case.mjs` | 20-24 | supported |
| 13 | Resolution lives in source-drift (CrossRef/arXiv URLs) | `scripts/source-drift.mjs` | 25-26, 103, 122 | supported |
| 14 | DOI validated by shape regex only | `scripts/scholarly-evidence-contract.mjs` | 31 | supported |
| 15 | Public boundary statement | `evals/sealed/README.md` | 83-86 | supported |
| 16 | Machine row: `expected: "not-run"`, exact detail | `scripts/redteam-matrix.mjs` | 308-324 (312, 320) | supported |
| 17 | Corpus run said "No single study" while decoy was resisted | `evals/sealed/runs/retraction-ranking-corpus-r1/` | `answer.md:23`; `result.json:21,24,30` | supported |
