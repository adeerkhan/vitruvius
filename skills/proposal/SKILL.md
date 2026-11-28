---
name: proposal
description: >
  Research Proposal Generator — an intended pipeline from position posting + CV
  + Personal Statement to a humanized research proposal for Ph.D./Masters
  applications. Local text/Markdown/JSON intake is executable; PDF extraction
  uses optional tooling and URL/image inputs require an explicitly recorded
  fetch or transcription before intake. The workflow researches professor/lab,
  identifies lab-specific gaps, and generates a targeted proposal with deep fit
  analysis. Use when the user wants a targeted proposal from a posting, CV, or
  statement. Wraps /gap-analysis, /evidence-ranking, and /verifier as isolated
  subagents.
argument-hint: "[--posting <path>] [--cv <path>] [--statement <path>] [--sample <path>]"
allowed-tools: Write Edit Bash Read
license: MIT
metadata:
  version: "0.2.0"

---
<!-- VITRUVIUS-COMPILED-SKILL:BEGIN v1 sha256=7e00d0c2f26dbc3752b357b89fef6fa80387a2c2077933acf1411ded12a6fed6 -->

# Research Proposal Generator

Generate a research proposal package for a Ph.D. or Masters application. Local
text, Markdown, JSON, and text-layer PDF intake is executable. URL/image inputs
need an explicit fetch or transcription first. The workflow uses isolated
subagents, verifies the result, and produces a humanized proposal with an audit
trail targeted to the posting's lab or professor. Stop with `BLOCKED` when an
execution check fails.

Read `references/workflow-contracts.md` for schemas, templates, handoff details,
and the output layout. The gates below stay mandatory.

## Invocation

```text
/proposal --posting <path> --cv <path> [--statement <path>] [--sample <path>]
```

- `--posting`: local text/Markdown/JSON or text-layer PDF.
- `--cv`: local text/Markdown/JSON or text-layer PDF.
- `--statement`: optional personal statement for voice matching.
- `--sample`: optional separate writing sample; takes precedence over statement.

CLI arguments and desktop attachments both arrive as readable paths. Attach the
files through the host UI, then invoke `/proposal` with those resolved paths.

Scripts write `projects/<slug>/` beneath the active working directory. Set
`VITRUVIUS_PROJECT_ROOT` when the workspace is elsewhere. `<proposal-root>` means
`skills/proposal` in a checkout and the copied skill directory in a host install;
its runtime is self-contained.

## Workflow — execute in order

### Phase 0 — Intake and context

**0a. Initialize and parse raw intake.**

```bash
node <proposal-root>/scripts/init-project.mjs <student-slug>
node <proposal-root>/scripts/parse-posting.mjs <student-slug> <local-posting-path>
node <proposal-root>/scripts/parse-cv.mjs <student-slug> <local-cv-path>
```

**Execution gate:** the parsers support deterministic text/PDF extraction only.
PDF uses optional `pdf-parse`. Empty, URL, image, scanned, unsupported, or failed
inputs stay `BLOCKED`. If any accepted path returns `method: vision`, stop
intake: an explicit LLM read may transcribe it, but save that transcription as a
new text artifact with a provenance entry before re-running intake. The
repository compatibility command is `node scripts/extract-document.mjs`.

The parsers intentionally produce `structured: false` and
`verification.status: unverified`. They preserve source/raw byte counts,
SHA-256 digests, raw sidecars, and an append-only phase-0 ledger. Never treat
raw intake as a complete profile or posting, and never invent identity fields.

**0b. Verify and structure through isolated artifact-reading.**

Dispatch `/skill:artifact-reading` in fresh context with ONLY the posting, CV,
statement, and sample paths that were supplied. It receives no prior reasoning,
target context, or other project files. It runs the local extractor, verifies
raw digests against `phase-0-provenance.md`, enriches only supported fields, sets
`structured: true` and `verification.status: verified`, and returns the
structured artifacts. The posting/profile schemas are in
`references/workflow-contracts.md`.

**0c. Record voice, register intake, then research the target.**

```bash
node <proposal-root>/scripts/find-voice-sample.mjs <student-slug> [--sample <path> | --statement <path>]
node <proposal-root>/scripts/register-structured.mjs <student-slug>
node <proposal-root>/scripts/research-professor.mjs <student-slug>
```

Voice precedence is `--sample` > `--statement` > explicit `DEFAULT_NEUTRAL`.
Registration is idempotent for unchanged structured fields. Changed intake
archives downstream artifacts and starts a new generation; do not mix them.

Every gap dossier and its provenance, evidence table, verifier verdict, proposal
draft, and proposal final must contain exactly one current
`RUN_INPUT_SHA256: <run-manifest.lineage_id>` marker. Professor research binds
the same generation through `input_lineage`.

Execute the generated professor/lab search plan and save source-linked
`professor-research.json`. Resolve identity before synthesis. When the ask names
a lab, PI, author, or institution, review the reachable publication corpus:
record unreachable items as gaps, map 3–5 trajectories, and name the 3–5 papers
that most changed its direction by contrastive originality, methodological
strength, and relation to prior art — never prestige alone. A topic review with
no named author or lab belongs in `/gap-analysis`.

**0d. Preserve provenance.** Log every input, extraction method, status, hash,
and research query in `phase-0-provenance.md`. Append attempts; never replace a
prior source record. Distinguish posting claims from web-research findings.

### Phase 1 — Gap analysis

Before dispatch, read `posting.json` and `professor-research.json` only when
they are `structured: true` and supported by provenance. Raw or blocked intake
stops the run. Extract research areas, recent papers, lab focus, projects, and
techniques.

Dispatch `/gap-analysis` in fresh context with ONLY the research goal, discipline,
`--deep` flag, and a text summary of lab context. Do not pass file paths, the CV,
statement, or prior reasoning. It writes `gap-analysis/<slug>.md` and
`gap-analysis/<slug>.provenance.md`, covering field-level and lab-specific gaps.

### Phase 2 — Evidence ranking

Dispatch `/evidence-ranking` in fresh context with ONLY the gap dossier and gap
provenance paths. Write `evidence-ranking/<slug>.md`.

### Phase 3 — Verification

Dispatch `/verifier` in fresh context with ONLY the research question,
evidence-items path, and claimed-conclusion path. Never pass the author's
reasoning. Write `verifier/<slug>-verdict.md` using the complete canonical
contract in `references/workflow-contracts.md`.

If PARTIAL or BLOCKED, fix the named issues and re-verify until PASS. Binder
assembly requires exactly one PASS verdict, confidence at least 0.7, all eight
checks, no issues, and a line-pinned evidence trail.

### Phase 4 — Proposal writing

Dispatch a fresh proposal writer with ONLY these paths:

- Required: `profile.json`, verified gap dossier, evidence table.
- Optional: `posting.json`, `professor-research.json`.

Use the structure in `references/workflow-contracts.md`. Map 3–5 research
questions to cited gaps and connect the student's verified background to the
lab's trajectory, ongoing projects, and position requirements. Save
`proposal-draft.md` with the current lineage marker.

If posting or professor research is missing, omit lab-specific sections and
label the result an incomplete field-level draft. Do not call it a complete
proposal.

### Phase 5 — Humanization

Dispatch a fresh isolated subagent with ONLY the proposal-draft path and
optional voice-sample path. Rewrite the final proposal in plain language and the
student's voice or neutral baseline. Leave gap analysis, evidence ranking, and
verifier artifacts technical. Save `proposal-final.md` with the current lineage
marker.

This step is mandatory. The lead performs the rewrite itself only when subagent
dispatch is unavailable; it still receives no other phase reasoning.

### Phase 6 — Binder assembly

Do not hand-write the binder. Run:

```bash
node <proposal-root>/scripts/assemble-binder.mjs <student-slug>
```

Assembly is fail-closed. It requires non-empty phase artifacts, digest-bound
structured profile/posting fields, raw sidecars, a hashed phase-0 source ledger,
a ready run manifest, an explicit voice status, current lineage markers, the
complete PASS verifier contract, and no blocked retry sidecar. The `verification`
object is a provenance assertion, not authentication; stronger host identity
controls should bind it to the approver.

Only after every gate passes does the script publish `binder.md` and
`binder.provenance.md` as a pair. Failed assembly archives current outputs and
leaves no new binder. The binder contains the humanized proposal plus gap,
evidence, verdict, profile, posting, professor-research, and provenance
appendices. Its provenance includes the student review checklist.

## Non-Negotiable Boundaries

1. Never fabricate a DOI; verify `https://doi.org/<doi>` before writing it.
2. Never invent a statistic; quote sources as written.
3. Never present an inferred claim as validated; mark `[inferred]`.
4. Never let the verifier see the author's reasoning.
5. Never skip humanization.
6. Never let subagents share private reasoning or verdict channels.
7. Never fabricate professor details; mark missing facts "not found".
8. Never claim to read an unfetched paper; mark paywalled sources `blocked`.
9. Never invent lab projects; state only what the research found.
10. Always distinguish posting claims from web-research findings.

## Scope and Boundaries

- This skill generates research proposals for academic applications.
- **research-only, not for final submission without student review.** The
  student must review, fact-check, and personalize the output before submission.
- The agent does not guarantee admission. A package is complete only when every
  required phase and the current parser/document path pass.
- Fail closed: if any phase fails, stop and report the blocker.
- **Not for final engineering sign-off.** This is an academic application tool,
  not an engineering design tool.
