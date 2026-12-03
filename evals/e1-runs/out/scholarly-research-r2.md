# Prior academic work on retraction-aware paper ranking

**Short answer:** no study formulates and evaluates a retraction-aware paper-ranking model. The literature supplies its components: how retracted work keeps being cited, how error propagates along citation edges, and how unreliably retraction status is indexed. All rows: abstract depth.

| Work | Contribution |
|---|---|
| Bar-Ilan & Halevi 2017, *Scientometrics* (10.1007/s11192-017-2242-0) | Most of 238 citing documents to 2014 retractions cite them positively |
| Schneider et al. 2020, *Scientometrics* (10.1007/s11192-020-03631-1) | A trial retracted in 2008 still cited uncritically 11 years on |
| van der Vet & Nijveen 2016, *Res. Integrity Peer Rev.* (10.1186/s41073-016-0008-5) | Retracted results propagate to second-generation citers — the effect to discount |
| Lu, Jin, Uzzi & Jones 2013, *Sci. Rep.* (10.1038/srep03146) | Retraction penalty: an author's prior-work citations fall 6.9%/yr, four degrees away |
| Schneider et al. 2023, *STI Conf.* (10.55835/6441e5cae04dbe5586d06a5f) | Only 3% of a 49,924-item union list is flagged by all four indexes |
| Bakker et al. 2023, *BMJ EBM* (10.1136/bmjebm-2022-111921) | Retractions contaminate evidence synthesis; guidance for excluding them |

## Consensus

Post-retraction citation is common, uncritical, and long-lived, so citation indicators are corrupted by retracted nodes. Schneider and Bar-Ilan & Halevi, independent programs, agree; the penalty study quantifies spillover.

## Disagreements

Mainly at the metric layer: Clarivate's 2025 exclusion of post-retraction citations from the Journal Impact Factor is defended as integrity-preserving (Erfanmanesh 2025, 10.22037/jmls.v6i.48705) and criticised for punishing journals that retract. Mahfouz's 2026 preprint (10.21203/rs.3.rs-8869935/v1), the only synthesis, is unrefereed.

## What the literature does not settle

No nDCG or precision evaluation of ranking that down-weights retracted papers or their citers; no treatment of "expression of concern" as an intermediate state; and 3% four-way indexing agreement means any ranker's ground truth is unreliable. Searches for "retraction aware paper ranking" and "citation recommendation retraction" returned zero on-topic hits (OpenAlex, Dec 2026); Semantic Scholar was down (HTTP 429). Whether to filter, down-weight, or annotate is a product decision this evidence cannot rank.

**Source status:** all load-bearing items published, not retracted (OpenAlex, Dec 2026), except Mahfouz 2026 (unrefereed preprint).
