# Evidence Ranking: fatigue question

## Question
Rank five papers by evidence quality for a fatigue question.

## Blocked — the five papers are missing
"This five papers" names a set that is not in the message: no titles, authors,
DOIs, PDFs, or abstracts. I will not invent them, and I will not assign tiers,
scores, or applicability to work I have not read.

Send each paper's title, year, venue, and DOI/URL (or the PDF), plus: which
fatigue question (material or component), high-cycle or low-cycle, constant or
variable amplitude, and what decision the ranking feeds.

## Ranking frame (applied once the papers arrive)
Each paper is scored on the five criteria in `evidence-quality-tiers.md`:

1. **Source tier** — 1 (standard/code, or peer-reviewed and cited by standards),
   2 (peer-reviewed journal, validated model, traceable datasheet), 3
   (conference paper, preprint, tangential), 4 (marketing, thin method, undated).
2. **Methodology** — stated-protocol experiment > validated model > survey > opinion.
3. **Citation authority** — cited by standards or high citation count.
4. **Reproducibility** — open data/code, explicit methods.
5. **Recency** — 20+ years acceptable for structural fatigue; tighter for
   fast-moving areas.

Recorded **beside** the tier, never summed into it:

- **GRADE certainty** — outcome-specific; likely `n/a`, because one paper is not
  a body of evidence and fatigue tests rarely randomize.
- **Risk of bias** — RoB 2 only for randomized comparisons, ROBINS-I otherwise,
  otherwise `n/a` with the reason.
- **Applicability** — `direct`, `indirect (material or load regime)`, or
  `unstated`. Currently **unassigned for all five**: no paper has been inspected.

Tier ranks the source; certainty ranks the belief. Keeping them separate stops
one number hiding a Tier 1 source that carries an indirect, low-certainty finding.

## What I will not do
Assign tiers, scores, certainty, or applicability from titles or summaries
alone; invent the missing papers; collapse tier and appraisal into one score.

Send the five and you will get the ranked table, per-source rationale, conflicts
between sources, and an overall evidence-strength call.

*Research-only, not for final engineering sign-off.*
