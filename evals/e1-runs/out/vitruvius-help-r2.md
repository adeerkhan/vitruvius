# Vitruvius Commands

Vitruvius is an engineering research agent: **discover → read → synthesize → verify → review**, with auditable provenance. All commands are slash commands.

## Entry points

| Command | What it does |
|---|---|
| `/vitruvius <discipline or question>` | Smart dispatcher — routes automatically. |
| `/vitruvius-help` | This reference card. |

## Disciplines

| Command | What it does |
|---|---|
| `/vitruvius:civil` | Civil / structural: buildings, bridges, steel, concrete, geotech. |
| `/vitruvius:mechanical` | Mechanical: design, thermal, fluids, materials. |
| `/vitruvius:software` | Software: architecture, frameworks, security. |
| `/vitruvius:electrical` | Electrical / electronics: power, controls, EMC. |
| `/vitruvius:architectural` | Architectural: building science, facades, codes. |

## Research and verification

| Command | What it does |
|---|---|
| `/vitruvius:engineering-research` | Shared research method (discover → read → verify → review). |
| `/vitruvius:verifier` | Blind Verifier — independent subagent checks a claim against evidence. |
| `/vitruvius:compare` | Source / standard / design comparison matrix. |
| `/vitruvius:review` | Severity-graded artifact review. |
| `/vitruvius:peer-review` | Adversarial peer review with severity-graded findings. |
| `/vitruvius:audit` | Claim-vs-implementation mismatch audit. |
| `/vitruvius:summarize` | Faithful structured document digest. |
| `/vitruvius:artifact-reading` | Anchored document reading and extraction. |
| `/vitruvius:standards-lookup` | Standards provisions (AISC, ACI, ASCE, IEEE, Eurocode). |
| `/vitruvius:scholarly-research` | Academic literature discovery (OpenAlex, arXiv, etc.). |
| `/vitruvius:evidence-ranking` | Rank and score evidence by quality tier. |
| `/vitruvius:gap-analysis` | Literature gap identification via triangulation. |
| `/vitruvius:design-alternatives` | Compare 3+ approaches with scored trade-offs. |
| `/vitruvius:fmea-brainstorm` | Failure-mode brainstorming with S/O/D ratings and RPN. |
| `/vitruvius:hypothesis-generation` | Freeze rival hypotheses with dated evidence boundaries. |

## Communication and workflow

| Command | What it does |
|---|---|
| `/vitruvius:eli5` | Plain-language engineering explanation. |
| `/vitruvius:simplified-technical-english` | Rewrite in ASD-STE100 controlled language. |
| `/vitruvius:research-to-post` | Draft hooks plus a copy-first card from a paper or repo. |
| `/vitruvius:proposal --posting X --cv Y` | Targeted Ph.D./Masters proposal workflow. |
| `/vitruvius:habit` | Extract research preferences for your approval. |

## The shared research method

1. **Plan** — write `outputs/.plans/<slug>.md`, get confirmation.
2. **Scale** — direct search; subagents only when decomposition helps.
3. **Gather** — multiple query angles, primary sources first.
4. **Draft** — no invented sources or numbers.
5. **Cite** — verify every reference means what it claims.
6. **Review** — adversarial pass; fix FATAL issues.
7. **Deliver** — final file plus `.provenance.md`.

Roles: `researcher`, `writer`, `verifier`, `reviewer`, `arbiter`, `goal-checker`, `habit`.

## Non-negotiables

- Never fabricate a source. A reference or it didn't happen.
- Every output carries a `.provenance.md` sidecar.
- Mark status honestly: `verified`, `inferred`, `blocked`, `unverified`.
- A numeric claim without unit, sign convention, and source is noise.

Say **"stop vitruvius"** or **"normal mode"** to end an active run; skills stay available on demand. Research-only — not for final engineering sign-off.
