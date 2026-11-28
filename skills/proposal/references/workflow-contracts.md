# Proposal Workflow Contracts

Schemas, templates, and output layout for `/proposal`. The skill keeps the
execution gates inline; this reference holds the detail those gates point to.
All paths are beneath `projects/<student-slug>/` unless stated otherwise.

## Runtime paths

`<proposal-root>` is `skills/proposal` in a repository checkout and the copied
skill directory in a self-contained host install. The parser scripts write
beneath the active working directory. Set `VITRUVIUS_PROJECT_ROOT` when that
workspace is elsewhere. Desktop attachments and CLI arguments both arrive as
readable local paths; URL and image inputs require an explicit fetch or
transcription before intake.

## Phase 0: deterministic intake

Run the raw parsers before asking for structured fields:

```bash
node <proposal-root>/scripts/init-project.mjs <student-slug>
node <proposal-root>/scripts/parse-posting.mjs <student-slug> <local-posting-path>
node <proposal-root>/scripts/parse-cv.mjs <student-slug> <local-cv-path>
node <proposal-root>/scripts/find-voice-sample.mjs <student-slug> [--sample <path> | --statement <path>]
```

The extractor accepts text, Markdown, JSON, and text-layer PDFs. PDF extraction
uses optional `pdf-parse`. Empty, URL, image, scanned, unsupported, and failed
extraction inputs are blocked. If any accepted path returns `method: vision`,
stop intake. A separate explicit read may transcribe the image or scanned
document, but the transcription must be saved as a new text artifact and
provenance entry before intake is re-run.

The parsers intentionally write `structured: false` and
`verification.status: unverified`. They preserve source/raw byte counts,
SHA-256 digests, raw sidecars, and an append-only `phase-0-provenance.md` entry.
They never invent identity fields. A failed retry preserves any prior valid
artifact; the blocked attempt is recorded in the primary artifact or a
`.blocked` sidecar. Any remaining blocked sidecar stops registration and binder
assembly.

### Structured posting

The isolated artifact-reading step verifies the raw digests against the phase-0
ledger, enriches only supported fields, sets `structured: true` and
`verification.status: verified`, then registration computes the structured
digest and lineage.

```json
{
  "status": "parsed",
  "structured": true,
  "professor": { "name": "...", "title": "...", "email": "..." },
  "university": "...",
  "department": "...",
  "lab": { "name": "...", "url": "..." },
  "position": { "type": "PhD", "funding": "...", "start": "..." },
  "research": { "areas": ["..."], "keywords": ["..."], "description": "..." },
  "requirements": { "required": ["..."], "preferred": ["..."] },
  "contact": { "email": "...", "url": "..." },
  "deadline": "...",
  "raw_text": "..."
}
```

The actual artifact also retains `source`, `resolved_source`, `method`, `pages`,
`raw_bytes`, `raw_sha256`, `source_bytes`, `source_sha256`, `structured_sha256`,
`verification`, and `warnings`. Do not replace those fields with the illustrative
schema above.

### Structured profile

`profile.json` keeps the same intake and verification fields. Its verified
structured fields include `name`, `targetLab`, and `researchInterests`; missing
facts stay null or empty rather than guessed. `cv-raw.txt` must exactly match
`raw_text` and its recorded digest.

### Voice sample

`--sample` takes precedence over `--statement`; with neither, use the explicit
`DEFAULT_NEUTRAL` baseline. A provided sample is marked `PROVIDED`. The file must
carry one of those status lines. Voice matching applies only to the final
proposal, never to the technical phase artifacts.

### Registration and lineage

After profile/posting fields are verified and the voice artifact exists:

```bash
node <proposal-root>/scripts/register-structured.mjs <student-slug>
```

Registration is idempotent for unchanged structured fields. Changed structured
fields require a new intake generation. Intake or research changes archive
downstream artifacts rather than mixing generations.

Every gap dossier and its provenance sidecar, evidence table, verifier verdict,
proposal draft, and proposal final carries exactly one current marker:

```text
RUN_INPUT_SHA256: <run-manifest.lineage_id>
```

`professor-research.json` binds the same generation through `input_lineage`.
The binder rejects missing, duplicate, stale, or mixed-generation markers.

## Phase 0: professor and lab research

Only a verified, registered posting can generate the research plan:

```bash
node <proposal-root>/scripts/research-professor.mjs <student-slug>
```

Execute the recorded searches, fetch the sources, and save source-linked
`professor-research.json`. Resolve the professor/lab identity before synthesis.
Record unreachable papers and unknown fields as gaps; never claim an unfetched
paper was read.

When the ask names a lab, PI, author, or institution, review the reachable
publication corpus:

1. Resolve identity through a professor profile, lab page, or institutional
   listing.
2. Collect reachable titles, years, venues, and DOI/URLs. Record every
   unreachable item as a gap.
3. Map 3–5 research trajectories across the corpus.
4. Name the 3–5 papers that most changed its direction, ranked by contrastive
   originality, methodological strength, and relation to prior art — never by
   author prestige alone.

A topic review with no named author or lab belongs in `/gap-analysis`.

```json
{
  "status": "parsed",
  "structured": true,
  "input_lineage": "<run-manifest.lineage_id>",
  "professor": { "name": "...", "title": "...", "profile_url": "..." },
  "lab": { "name": "...", "url": "...", "description": "...", "members": [] },
  "recent_papers": [{ "title": "...", "year": 2024, "doi": "...", "key_contribution": "..." }],
  "research_focus": ["..."],
  "ongoing_projects": ["..."],
  "sources_consulted": ["..."],
  "search_plan_sha256": "<sha256 of professor-search-plan.txt>",
  "provenance": "phase-0-provenance.md",
  "verification": { "status": "verified", "provenance": "phase-0-provenance.md" }
}
```

The search-plan digest, provenance pointer, verification status, and lineage
must all match. `sources_consulted` must be non-empty. Distinguish posting claims
from web-research findings.

## Isolated phase handoffs

Each phase receives only its listed inputs and writes only its named outputs.
No subagent receives another subagent's private reasoning or shares a verdict
channel.

| Phase | Inputs | Outputs |
| --- | --- | --- |
| Gap analysis | Research goal, discipline, `--deep`, and a text summary of lab context; no file paths, CV, statement, or prior reasoning | `gap-analysis/<slug>.md`, `gap-analysis/<slug>.provenance.md` |
| Evidence ranking | Gap dossier path and gap provenance path | `evidence-ranking/<slug>.md` |
| Verification | Research question, evidence-items path, claimed-conclusion path; never author reasoning | `verifier/<slug>-verdict.md` |
| Proposal writing | Required profile, gap dossier, and evidence-table paths; optional posting and professor-research paths | `proposal-draft.md` |
| Humanization | Proposal draft path and optional voice-sample path | `proposal-final.md` |

Gap analysis covers both field-level and lab-specific gaps: active lab questions,
techniques not yet applied to new problems, and adjacent areas the lab could
enter. Unsupported inferences are marked `[inferred]`; missing lab facts are
"not found".

The verifier must return the complete canonical artifact: one machine verdict,
one matching prose verdict, findings, all eight checks (applicability, units,
completeness, missing factors, calculation, source-to-claim, conflict, and
entailment), issues, a substantive corrected conclusion, and a line-pinned
evidence table. PARTIAL or BLOCKED returns to the named issues and
re-verification; binder assembly requires exactly one PASS with confidence at
least 0.7 and no issues.

## Proposal structure

The writer adapts to available evidence but keeps the decision and fit explicit:

```markdown
# Research Proposal: [Specific Topic]
**Target:** [Professor Name or "Engineering Research"], [University or "Target Institution"]
**Position:** [PhD/MS] starting [Date or "Fall 2027"]

## Motivation
[Field-level motivation grounded in the student's CV experience]

## Research Gaps
### General Gaps
[2–3 field-level gaps with citations]

### Lab-Specific Opportunities
[1–2 gaps aligned with specific recent papers, when posting and professor research exist]

## Proposed Research
[3–5 research questions mapped to gaps]

## Fit with [Professor]'s Lab
### Research Alignment
[Connection between the student's background and the lab's trajectory]

### Specific Contributions
[Projects the student could contribute to, based on ongoing lab work]

### Skills Match
[Student skills mapped to position requirements]

## References
[Key citations]
```

If posting or professor research is missing, omit the lab-specific sections and
label the result an incomplete field-level draft. Do not call it a complete
proposal. The fresh humanizer then rewrites only the final proposal in plain
language and the provided voice or neutral baseline.

## Binder assembly

Do not hand-write the binder. Run:

```bash
node <proposal-root>/scripts/assemble-binder.mjs <student-slug>
```

The script publishes `binder.md` and `binder.provenance.md` as a pair only after
all gates pass. It requires non-empty phase artifacts, digest-bound structured
profile/posting fields, raw sidecars, a hashed phase-0 source ledger, a ready
run manifest, an explicit voice status, current lineage markers, and the full
PASS verifier contract. Any remaining blocked retry sidecar stops assembly.
Failed assembly archives current outputs and leaves no new binder.

The binder contains the humanized proposal as its executive summary and
appendices for gap analysis, evidence ranking, verdict, researcher profile,
position posting, professor/lab research, and provenance. Its provenance lists
required and optional artifacts plus a student review checklist. The
`verification` object is a provenance assertion, not authentication; a host
with stronger identity controls should bind it to the approver.

## Output layout

```text
projects/<student-slug>/
├── profile.json
├── voice-sample.txt
├── posting.json
├── posting-raw.txt
├── cv-raw.txt
├── phase-0-provenance.md
├── run-manifest.json
├── *.blocked
├── professor-research.json
├── professor-search-plan.txt
├── gap-analysis/
│   ├── <slug>.md
│   └── <slug>.provenance.md
├── evidence-ranking/
│   └── <slug>.md
├── verifier/
│   └── <slug>-verdict.md
├── proposal-draft.md
├── proposal-final.md
├── binder.md
└── binder.provenance.md
```

## Method provenance

These are method-only attributions. No reference-system prose or code is
reproduced here.

| Pattern | Source | How `/proposal` uses it |
| --- | --- | --- |
| Subagent isolation | src-03 | Each phase runs in fresh context and hands off through files |
| Non-negotiable boundaries | src-07 | Hard integrity rules apply at every phase |
| Voice matching | isolated tone-pass subagent | Matches the student's own writing style |
| Receipts reconciliation | src-03 | Every search/query is logged in provenance |
| Ledger-first audit | src-05 | `binder.provenance.md` records the run |
| Claim-vs-diff verification | src-03 | Verifier maps every claim to a source line |
