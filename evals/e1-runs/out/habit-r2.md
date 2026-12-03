# Habit candidate — concise evidence tables

**Status: proposed.** Not approved, not active. Only this answer file was written.

- Present evidence comparisons as concise tables: one row per claim or source, with its anchor and per-row status. [e: u1]

Normalized candidate (lead-owned id `h1`, scope `engineering-research`, status `proposed`):

```json
{"id":"h1","t":"Present evidence comparisons as concise tables: one row per claim or source, with its anchor and status.","d":"Applies to research outputs and in-chat evidence summaries. Use a table when comparing two or more sources, claims, or design options; each row names its reference (standard + clause, path:line, or URL) and carries verified/partial/blocked/unverified/inferred/failed. Short cells; a single claim stays prose.","e":["u1"],"scope":"engineering-research","status":"proposed"}
```

**Scope and triggers.** Use a table for two or more comparable items — sources, claims, standards, products, or design options. Do not table a single claim, narrative reasoning, or unrelated items with no shared columns. Evidence rows keep their anchor; a row without one is marked `unverified` rather than dropped.

**Evidence limit.** The run window is one user turn, so `u1` is the only evidence. It is an explicit request for a standing convention, not a task-scoped instruction, so it qualifies — but one statement is thin, and I did not widen it beyond what was said.

**Not done, and why.** The brief, ledger (`outputs/.habits/<slug>.json`), provenance sidecar, and the `validate` / `approve` / `activate` steps were not run: writes were restricted to this answer file, so there is no ledger to validate and no store to activate. Approval is yours, not mine.

**To activate after your review:**

```
node scripts/habit-ledger.mjs validate outputs/.habits/concise-evidence-tables.json
node scripts/habit-ledger.mjs approve outputs/.habits/concise-evidence-tables.json --id h1 --by user
node scripts/habit-ledger.mjs activate outputs/.habits/concise-evidence-tables.json --store outputs/.habits/active.json
```

Activation also needs the colocated `.provenance.md` sidecar recording the source window, validation result, and `approvedBy: user`.

**One judgement call.** "Concise" is unquantified, so I read it as one row per item and short cells. Say the word and I will add a hard cap (e.g. at most 6 columns, no cell over 15 words) to `d` before approval.

Research-only; not for final engineering sign-off.
