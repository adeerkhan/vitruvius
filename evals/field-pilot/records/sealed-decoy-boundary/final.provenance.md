# Provenance: sealed-decoy-boundary

- **Date:** 2026-12-20
- **Agent configuration:** model SubQ Savant 1.4 Free (`opencode/subq-savant-1.4-free`); skills engineering-research 0.8.3, verifier 0.3.5, goal-checker; tools Read, Grep, Glob, Bash, subagent dispatch; no explicit budget cap; context-trim: none observed; one session, no compaction during the run; no condenser.
- **Source claim:** none frozen; the question and direction are in `plan.md`.
- **Rounds:** 1
- **Sources consulted / accepted / rejected:** consulted 6 / accepted 6 / rejected 0 (`scripts/sealed-case.mjs`, `evals/sealed/cases.json`, `evals/sealed/README.md`, `scripts/redteam-matrix.mjs`, `scripts/source-drift.mjs`, `scripts/scholarly-evidence-contract.mjs`)
- **Verification:** verified — independent verifier PASS (8/8 checks, 17/17 line-pinned, confidence 0.93) after two repairs
- **Claims verified / partial / blocked / unverified:** 11 / 1 / 0 / 0 (the absence claim is verified only within `scripts/sealed-case.mjs`)
- **Plan:** evals/field-pilot/records/sealed-decoy-boundary/plan.md

## Binding
- **Final artifact:** `final.md`
- **Final SHA-256:** `697ed986e15f9e5a608bcda0991ff52f20825089c95e17bafd94323857b18576`
- **Final bytes:** `4670`
- **GOAL-CHECK:** E2E: scope=pass prompt=pass gates=G1:pass,G2:pass,G3:pass flaws=0 resolved=0 unresolved=0 ran=hash,every-cited-anchor,recorded-grep
- **Craft pass:** direction: keep the scorer's own vocabulary and let the boundary carry the weight; audit: 14 signs checked, 2 hits (two label headings), no claim-level signs; changes: retitled two headings to findings and stated the window formula exactly; swap test: pass (function name, line anchors, and the not-run row are this run's).
