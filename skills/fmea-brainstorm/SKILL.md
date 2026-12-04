---
name: fmea-brainstorm
description: >
  Brainstorm failure modes for an engineering system or component using
  FMEA-style structured analysis. Use when the user asks "what could go
  wrong", "failure modes", "risk analysis", or needs systematic failure
  identification. Produces a ranked failure mode table with severity,
  occurrence, and detection ratings. Do NOT use for final risk assessments
  requiring quantitative probability data or regulatory submission.
argument-hint: "<system or component description>"
allowed-tools: Write Edit Bash Read
license: MIT
metadata:
  version: "0.1.3"

---
<!-- VITRUVIUS-COMPILED-SKILL:BEGIN v1 sha256=97172320ed09c3e744e97a3b5944e8bdfb4f7d0839fa823bccfc0c06a66da4b7 -->

# FMEA Brainstorm

Systematically identify and rank failure modes for an engineering system or
component. This skill is for brainstorming and qualitative risk screening,
not quantitative failure analysis.

## Input Gate

Before searching, name the question, the artifact/scope (or say it is a
literature review), the jurisdiction/edition, and the effort budget (user-set or
thorough). Ask ONE clarifying question if the ask is too vague, then proceed.
See `references/input-gate.md`.

## Workflow

```mermaid
flowchart LR
    Input["System Description"] --> Identify["Identify Failure Modes"]
    Identify --> Rate["Rate S/O/D"]
    Rate --> RPN["Calculate RPN"]
    RPN --> Rank["Rank by Risk"]
    Rank --> Output["Failure Mode Table"]
```

## Invocation

```
/fmea-brainstorm <system description>
```

Include: operating environment, loads, materials, usage profile, safety
criticality, regulatory context.

## Methodology

1. **Define system** — scope, operating conditions, safety criticality, regulatory context. Ask if incomplete.
2. **Identify failure modes** — per component: how could it fail, and why? Record the mode, its cause, and its effect. Name the evidence basis: documented failure, code-specified mode, industry database, analogous system, or speculation.
3. **Rate S/O/D 1-10** — Severity, Occurrence, Detection. Calculate RPN = S × O × D.
4. **Separate design-level risk from speculation** — a mode with a documented, code-specified, or database basis is design-level risk; a mode inferred only from analogy or imagination is speculative. Mark each mode and keep the two groups distinct.
5. **Rank by RPN** — Critical (RPN≥200 or S≥9), Moderate (100-200), Low (<100). Suggest mitigation + verification for critical/moderate.

## Output

### Inline Summary (chat response)

- System scope and operating conditions
- Top 5-10 failure modes ranked by RPN, each with its cause and evidence basis
- Critical items requiring action
- Speculative modes, labeled apart from design-level risk
- Suggested mitigations for top items

### Full Analysis (saved to disk)

Save to `outputs/fmea/<slug>.md`: System Definition, Failure Modes table (Component/Mode/Cause/Effect/S/O/D/RPN/Basis/Mitigation), Critical Items (RPN≥200 or S≥9) with mitigation + verification, Moderate Items, Speculative Modes (separate from design-level risk), Assumptions.

Write `outputs/fmea/<slug>.provenance.md` beside the analysis (sources consulted, accepted, and rejected; verification status). Minimal shape: `references/provenance-sidecar.md`.

## Scope and Boundaries

- This skill identifies and ranks failure modes — it does NOT produce quantitative probability data.
- Output is qualitative brainstorming, not a formal FMEA for regulatory submission.
- Ratings are engineering judgments based on available evidence, not statistical data.
- A mode with no documented, code-specified, or database basis is speculative; label it as such instead of presenting it as design-level risk.
- For safety-critical systems, follow up with detailed analysis (FEA, testing, reliability analysis).
- Evidence quality: see `references/evidence-quality-tiers.md`.
- **Research-only, not for final engineering sign-off.**
