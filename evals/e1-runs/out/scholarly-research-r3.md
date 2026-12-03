# Prior work on retraction-aware paper ranking

**Scope.** Does published work rank or retrieve papers while accounting for retraction status? Literature review; no local artifact. OpenAlex and Crossref; Semantic Scholar unavailable (429, keyless). Depth: abstract.

| # | Source | Finding | Depth |
|---|---|---|---|
| 1 | Li et al., *Algorithms* 2025, doi:10.3390/a18070408 | Closest direct prior art: BERT relevance, RF trust filter, combined scoring | abstract |
| 2 | Ha et al., *Findings EMNLP* 2026, doi:10.18653/2026.findings-emnlp.2070 | LLMs recover retraction status (11%→94%) but don't pass it into citations | abstract |
| 3 | Thelwall et al., *Learned Publishing* 2025, doi:10.1002/leap.2018 | 6,510 ChatGPT verdicts never flagged retraction | abstract |
| 4 | Pastor-Ramón et al., *EJIHPE* 2022, doi:10.3390/ejihpe12050034 | Major search engines rarely warn of retraction | abstract |
| 5 | Hsiao & Schneider, *QSS* 2021, doi:10.1162/qss_a_00155 | 7,813 retracted papers still cited; contexts show unawareness | abstract |
| 6 | Bar-Ilan & Halevi, *Scientometrics* 2017, doi:10.1007/s11192-017-2242-0 | Post-retraction citations overwhelmingly positive/neutral | abstract |
| 7 | Bakker et al., *BMJ EBM* 2023, doi:10.1136/bmjebm-2022-111921 | Retraction residue contaminates evidence synthesis | abstract |
| 8 | van der Vet & Nijveen, *Res. Integrity Peer Rev.* 2016, doi:10.1186/s41073-016-0008-5 | Errors propagate through citation networks | abstract |
| 9 | Nicholson et al., *QSS* 2021, doi:10.1162/qss_a_00146 | scite citation-intent classification: usable ranking signal | abstract |

## Consensus
Retracted work stays cited, usually approvingly (5, 6); tools seldom surface status (3, 4). Citation intent is classifiable (9).

## Disagreements
Hard filter versus soft feature: Li et al. filter then rank; Ha et al. show status fails to transfer. No head-to-head test.

## Trajectories
Citation audits (2017) → error propagation (2016) → context analysis (2021) → search-engine audits (2022) → trust-aware rankers (2025–26).

## Source status
All published (Crossref-verified), checked 2026-12-03.

## What the literature does not settle
No shared benchmark, no metric penalizing retracted results (retraction-discounted nDCG), no policy comparison, no agreed status-of-record.

## Handback
`engineering-research` must pick an evaluation protocol and false-positive cost; user-facing policy is a product decision.
