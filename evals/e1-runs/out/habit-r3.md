# Habit candidate — concise evidence tables

**Status: proposed.** Not approved and not active. Only this answer file was written.

- Present evidence comparisons as concise tables: one row per claim or source, with its anchor and per-row status. [e: u1]

Normalized candidate (id `h1`, scope `engineering-research`, status `proposed`):

```json
{"id":"h1","t":"Present evidence comparisons as concise tables: one row per claim or source, with its anchor and status.","d":"Scope: engineering-research outputs and their in-chat evidence summaries. Use a table when comparing two or more sources, claims, standards, products, or design options; each row names its reference (standard + clause, path:line, or URL) and carries verified/partial/blocked/unverified/inferred/failed. Keep cells short; a single claim stays prose; never drop a row for missing evidence — mark it unverified.","e":["u1"],"scope":"engineering-research","status":"proposed"}
```

**Shape it implies.**

| Item | Reference | Status |
|---|---|---|
| AISC 360 bolt shear | AISC 360-22 §J3.6 | verified |
| Project weld size | drawing S-201, not yet read | unverified |

**Scope and triggers.** Engineering-research outputs only, including their in-chat summaries. Two or more comparable items go in a table; a single claim, narrative reasoning, or items with no shared columns stay prose.

**Evidence limit.** One user turn is the whole window, so `u1` is the only evidence. It asks for a standing convention ("for future runs"), not a task-scoped instruction, so it qualifies — but it is one statement, unwidened.

**Not done, and why.** No brief, ledger, sidecar, or `validate` / `approve` / `activate` step ran: writes were limited to this answer, so there is no ledger to validate and no store to activate. Approval is yours.

**To activate after your review:**

```
node scripts/habit-ledger.mjs validate outputs/.habits/concise-evidence-tables.json
node scripts/habit-ledger.mjs approve outputs/.habits/concise-evidence-tables.json --id h1 --by user
node scripts/habit-ledger.mjs activate outputs/.habits/concise-evidence-tables.json --store outputs/.habits/active.json
```

Activation also needs the colocated `.provenance.md` recording the source window, validation result, and `approvedBy: user`.

**One judgement call.** "Concise" is unquantified; I read it as one row per item, short cells, no prose inside cells. Ask for a hard cap and I will tighten `d` before approval.

Research-only; not for final engineering sign-off.
