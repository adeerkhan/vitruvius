# Delivery, Audit, and Ledgers

Detail for the Step-1 dispatch freeze and Steps 6.5 and 7. The skill keeps the
gates and provenance shape inline; this reference holds the audit recipe and
runtime ledger commands.

## Post-edit verification audit

After the verifier passes and before delivery, scan the candidate adversarially:

1. Every numeric claim maps to a source with section and line.
2. Every standard citation says what the claim says.
3. Unsupported claims are sourced, downgraded, or removed.
4. Topic overlap is not entailment; the source must support the specific
   number, quotation, or conclusion.
5. `verified` and `confirmed` require direct evidence.
6. Paywalled evidence stays `blocked`; contents are never guessed.

Use `references/verifier-citation-rules.md` for orphan citation/source checks
and `references/result-provenance-audit.md` for scores, benchmarks, figures, and
claims of gain.

### Quality gate

- Claim coverage: at least 80% of claims are `verified` or `partial`.
- Line pinning: at least 80% of findings cite a specific section or line.
- No fabrication: zero `verified` claims without a direct source read.
- Provenance: all consulted, accepted, and rejected sources are listed.

Fix the named failures and re-run once. A second failure delivers with
`Verification: PARTIAL` and the unresolved issues in provenance. If verification
could not be completed, use `Verification: BLOCKED` and list the missing checks.
The final candidate is `<slug>-revised.md` when present, otherwise
`<slug>-cited.md`.

## GOAL-CHECK and delivery

Only a valid `DONE` and promotable record permits copying the candidate to
`outputs/<slug>.md` or `papers/<slug>.md`. Default is NOT-DONE. Repair named
items only and retain accepted evidence and verifier results. A second NOT-DONE
on the same axis delivers honestly with the unmet asks listed in the provenance
sidecar.

The provenance sidecar sits beside the final artifact and carries the final
hash/bytes, date, agent configuration, rounds, source counts, verification
label, claim counts, plan path, E2E line, and craft-pass record.

## Re-checking a delivered source

A source that was correct at delivery can drift: a DOI is retracted, an arXiv
paper gains a version, a URL disappears. Re-check it with:

```bash
node scripts/source-drift.mjs <sources.json> [--json] [--today YYYY-MM-DD]
```

The input is one source, an array, or an evidence ledger with a `sources`
array. Each source is reported `unchanged`, `changed` (with the differing
fields), `retracted` (a retraction or expression of concern in the registry),
or `unavailable`. The check never edits the record: a changed source is a
verification event, and an unreachable registry is `unavailable`, never
`unchanged`. Re-read a changed source before reusing its claim.

## Run ledger

Start the run at dispatch, not delivery:

```bash
node <skill-root>/scripts/log-run.mjs --begin --run-id <uuid> --freeze <slug>-goal-requirements.json
```

The completion entry uses the same `--run-id`:

```bash
echo '<ledger_json>' | node <skill-root>/scripts/log-run.mjs --run-id <uuid>
```

```json
{
  "skill": "engineering-research",
  "topic": "<slug>",
  "discipline": "<discipline>",
  "status": "completed",
  "verdict": "<verified|partial|blocked|failed>",
  "sources_consulted": 0,
  "claims_verified": 0,
  "claims_blocked": 0
}
```

The logger adds the stable `run_id` and UTC `timestamp`, measures `wall_ms`, and
records the frozen file's SHA-256; a caller-asserted wall time is refused. A
changed frozen file fails unless `--refreeze` records the was/now hashes. A
deleted manifest is never allowed.

The skill-local wrapper defaults `.runs/` to the active project directory. The
repository compatibility command keeps the checkout-local default unless an
override is supplied. Set `VITRUVIUS_PROJECT_ROOT` when the active project differs
from the command's working directory. Concurrent writers use a bounded lock
with an expiring lease; expired leases are reclaimed. A legacy lock without an
expiry fails closed until an operator verifies it is safe to remove
`.log-run.lock`.

## Evidence ledger

After `log-run.mjs` returns a `run_id`, record source, search, and claim mappings
as one `evidence.v1` document. The fields and fail-closed rules are in
`references/evidence-ledger.md`. A validator pass proves shape and hashes, not
that a source says what a claim says.

## Labels and evidence quality

Use `references/verification-labels.md`. Before responding, verify that required
artifacts exist; otherwise set the label and list missing checks.

Score evidence with `references/evidence-quality-tiers.md`. Critical claims need
Tier 1 or Tier 2 sources. Tier 3 supports but cannot stand alone for a critical
claim; Tier 4 is rejected as primary evidence. Use `verified`, `partial`,
`blocked`, `unverified`, `inferred`, or `failed` honestly.
