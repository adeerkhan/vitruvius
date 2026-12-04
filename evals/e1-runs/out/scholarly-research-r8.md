# Prior academic work on retraction-aware paper ranking

**Question.** Which published academic work formulates, implements, or evaluates paper ranking or retrieval that accounts for retraction status — and what adjacent evidence bears on whether such a ranker is feasible?

**Scope:** `field` review. **Decision it informs:** whether to build a retraction-aware ranking layer, and which layer (search ranking, bibliometric indicator, or evidence synthesis) the prior art actually covers. **Non-goals:** no design recommendation, no benchmark construction, no claim about a local codebase. **Budget:** thorough.

**Short answer.** No retrieved work formulates a *ranking objective* that scores retraction status and evaluates it with ranking metrics. The closest published system ranks academic search results but handles retraction as a hard pre-ranking filter, not as a term in the ranking function (Li et al. 2025, Sec. 4.2–4.3). Around that gap sit four strands: an IR research agenda for retractions (Wang 2023), LLM citation-recommendation tests (Ha et al. 2026; Labenbacher et al. 2026), a proposed retraction-aware *evaluation* score for AI-scientist outputs (Chauhan 2026, preprint), and the citation-fate and indexing literature that supplies the motivation and the ground-truth problem. All findings are capped at the depth actually read; abstract-only claims are marked `partial`.

Legend for the Question column: **Q1** does a retraction-aware ranker exist? **Q2** does retraction status reach retrieval or LLM outputs? **Q3** is retraction status reliably indexed? **Q4** what happens to citations after retraction? **Q5** what components or agenda exist?

| # | Work (stable ID) | Question | What it establishes | Depth | Locator |
|---|---|---|---|---|---|
| 1 | Li, Zhang, Chen & Ma 2025, *Algorithms* 18:408 — doi:10.3390/a18070408 | Q1 | Three-layer system: BERT similarity → Random Forest removal of problematic articles → trust-weighted ranking. Closest prior art, but retraction enters only as a filter. | pdf-page | Sec. 4.2–4.3, pp. 7–8; Sec. 5.5, p. 16 |
| 2 | Wang 2023, CHIIR, pp. 69–82 — doi:10.1145/3576840.3578281 | Q5 | Perspective/framework arguing IR systems must integrate a retracted paper with its notices, add facets, and change interaction design. Agenda, not an evaluated ranker. | abstract | Abstract (OpenAlex W4327909846) |
| 3 | Chauhan 2026, arXiv:2606.04220 (preprint) | Q1, Q5 | Proposes a retraction-aware evaluation score R_a penalising uncontextualised retracted citations; computable from Retraction Watch + Crossref. Metric for outputs, not a paper ranker. | section | Sec. 6.2, Eq. (3) |
| 4 | Ha, Favre, Labbé & Portet 2026, Findings of EMNLP — doi:10.18653/2026.findings-emnlp.2070 | Q2 | With web search, correct retraction-status answers rise 11.0%→94.0%, yet models still recommend retracted papers without warning in 10.2% of citation-recommendation answers. | pdf-page | Abstract, p. 1; Sec. 4.1, 4.4; Sec. 7 |
| 5 | Labenbacher et al. 2026, *J. Med. Internet Res.* — doi:10.2196/88766 | Q2 | Nine free GenAI tools: none consistently handled retracted articles; research-focused tools produced no fully correct response set; topic-overview inclusion error >40% for several tools. | abstract | Abstract (OpenAlex record) |
| 6 | Hsiao & Schneider 2021, *Quant. Sci. Stud.* — doi:10.1162/qss_a_00155 | Q4 | Of 13,252 post-retraction citation contexts, 722 (5.4%) acknowledged the retraction; 94.6% did not. | section | Sec. 4.4.1 |
| 7 | van der Vet & Nijveen 2016, *Res. Integr. Peer Rev.* — doi:10.1186/s41073-016-0008-5 | Q4, Q2 | Error propagation through direct citers; authors report Google Scholar, Scopus and Web of Science added no warning to the retracted paper. | section | Discussion |
| 8 | Bar-Ilan & Halevi 2017, *Scientometrics* — doi:10.1007/s11192-017-2242-0 | Q4 | 238 citing documents to 2014 retractions: the vast majority of citations are positive despite the notice and regardless of retraction reason. | abstract | Abstract (OpenAlex record) |
| 9 | Lu, Jin, Uzzi & Jones 2013, *Sci. Rep.* 3:3146 — doi:10.1038/srep03146 | Q4 | A retraction is associated with citation losses of ~6.9%/yr across an author's prior work, up to four degrees of separation. | abstract | Abstract (OpenAlex record) |
| 10 | Bakker et al. 2023, *BMJ Evid.-Based Med.* — doi:10.1136/bmjebm-2022-111921 | Q5 | Evidence-synthesis guidance: databases/search engines should display retraction status with human- and machine-readable indicators and alert prior citers. | section | Sec. "Existing databases and search engines may be enhanced to" |
| 11 | Fu & Schneider 2020, JCDL — doi:10.1145/3383583.3398514 | Q5 | Keystone framework uses argumentation + citation context to test whether a citing paper's findings *depend* on an unreliable source. | abstract | Abstract (OpenAlex record) |
| 12 | Zheng et al. 2024, JCDL — doi:10.1145/3677389.3702526 | Q5 | Defines unreliability propagation; compares metadata/heading, keyword, and ML approaches to flag propagating publications. | abstract | Abstract (OpenAlex record) |
| 13 | Schneider et al. 2023, STI Conf. — doi:10.55835/6441e5cae04dbe5586d06a5f | Q3 | Union list of 49,924 items: only 1,593 (3%) are deemed retracted by all four of Crossref, Retraction Watch, Scopus, WoS; ~30% disagree. | abstract | Abstract (OpenAlex record) |
| 14 | Ortega & Delgado-Quirós 2024, *Scientometrics* — doi:10.1007/s11192-024-05034-y | Q3 | Seven-database coverage comparison; non-selective databases index more retracted literature; recommends querying more than one source. | abstract | Abstract (OpenAlex record) |
| 15 | Hauschke & Nazarovets 2025, *J. Inf. Sci.* — doi:10.1177/01655515251322478 | Q3 | OpenAlex collapsed retraction metadata into one `is_retracted` boolean, causing misclassification (Dec 2023–Mar 2024 data). | abstract | Abstract (OpenAlex record) |
| 16 | Nicholson et al. 2021, *Quant. Sci. Stud.* — doi:10.1162/qss_a_00146 | Q5 | scite classifies citation intent (supporting/contrasting/mentioning) at scale — a usable signal, but not retraction-aware. | abstract | Abstract (OpenAlex record) |
| 17 | Shepperd & Yousefi 2023, *PLoS ONE* — doi:10.1371/journal.pone.0285383 | Q4 | 2,816 CS retractions in Retraction Watch; post-retraction citation behaviour and contamination risk for secondary studies. | abstract | Abstract (OpenAlex record) |
| 18 | Oppenlaender 2026, arXiv:2602.19197 (preprint) | Q5 | Bibliometric comparison of 46,087 retractions across 10 publishers; describes "retraction-aware retrieval" as an emerging system class. | abstract | Abstract (arXiv) |

## Consensus

**1. Retracted work keeps being cited, mostly without acknowledgement.** Hsiao & Schneider's database-wide context study (Sec. 4.4.1: 722/13,252 = 5.4%) and Bar-Ilan & Halevi's 238-document context sample (abstract: vast majority positive) reach the same conclusion from different corpora and methods — one on PubMed/PMC citation contexts, one on ScienceDirect retractions. The agreement holds for biomedicine and for 2014–2016 retractions; it does not establish the rate for other fields or later years.

**2. Retraction status is weakly surfaced by the systems researchers actually use.** van der Vet & Nijveen report no warning on Google Scholar, Scopus or Web of Science (Discussion), and Wang's IR perspective states many systems neither identify retractions nor integrate a paper with its notice (abstract). The agreement is about *display and integration*, not about whether a determined user could find the notice.

**3. Retraction metadata is inconsistent across databases.** Schneider et al. (3% four-way agreement, ~30% disagreement) and Ortega & Delgado-Quirós (seven-database divergence) independently show that the ground truth a ranker would consume is contested; Hauschke & Nazarovets add a concrete OpenAlex failure mode (`is_retracted` boolean). All three are abstract-depth here, so this is a `partial` consensus about the literature's claim, not a re-measurement.

## Disagreements

**1. Hard filter versus soft signal versus annotation.** Li et al. remove predicted-problematic articles before ranking (Sec. 4.2), while Bakker et al. argue for display/labelling and alerts (Sec. "Existing databases...") and Ha et al. show that status should change what a citation recommender outputs (Sec. 4.1, 4.4). These are different policies with different error costs: Li et al. report 29% of non-retracted papers wrongly flagged (Sec. 5.5), which a display-only policy would tolerate but a filter policy converts into lost relevant results. What would resolve it: a cost-sensitive head-to-head on one query set reporting precision/recall, nDCG, and false-positive harm.

**2. Is the failure detection or use?** Ha et al. find models can answer retraction status correctly 94.0% of the time with web search yet still cite retracted papers without warning (10.2%), implying a *use* failure. Labenbacher et al. find free tools often fail to detect or report status at all, implying a *detection/display* failure. Both can be true: the tasks differ (explicit status question vs. open literature search) and the tool sets differ. What would resolve it: a task-separated evaluation that scores detection, disclosure, and citation choice independently.

**3. Which database is the status of record.** Schneider et al. treat cross-source disagreement as the problem; Ortega & Delgado-Quirós conclude non-selective databases (Dimensions, OpenAlex, Scilit, The Lens) are more complete but also note inaccurate labelling; Hauschke & Nazarovets show OpenAlex's own consolidation is buggy. There is no agreed authoritative source in this literature. What would resolve it: a reconciled, manually validated union list used as ground truth, with per-source precision/recall.

## Trajectories

**1. Citation-fate studies (2013 → 2021).** Lu et al. (2013) quantify the retraction penalty on an author's prior work; van der Vet & Nijveen (2016) trace propagation through a complete citation network; Bar-Ilan & Halevi (2017) classify citation context; Hsiao & Schneider (2021) scale context analysis to 7,813 retracted papers. The line moves from *whether* retracted work is cited to *how* it is cited, and finds acknowledgement rare.

**2. Information retrieval and recommendation (2023 → 2026).** Wang (2023) sets an IR agenda (integrate notices, add facets, redesign interaction); Li et al. (2025) implement filter-then-rank with a trust score; Ha et al. (2026) test LLM citation recommendation with retrieved status; Labenbacher et al. (2026) evaluate consumer GenAI tools; Chauhan (2026 preprint) proposes a retraction-aware evaluation score. The direction of travel is from *display the status* toward *score the system that uses it* — but the published ranking layer in Li et al. still does not include retraction in its score.

**3. Metadata and indexing (2023 → 2025).** Schneider et al. (2023) measure four-source agreement; Ortega & Delgado-Quirós (2024) compare seven databases; Hauschke & Nazarovets (2025) document an OpenAlex boolean-field failure. This strand increasingly looks like the binding constraint on any ranker: the label is unreliable before the ranking problem starts.

## Source status

All 18 sources checked 2026-12-04. Sixteen are published; two are preprints (Chauhan 2026, Oppenlaender 2026). No source used for a `verified` claim is retracted or under an expression of concern. Li et al. 2025, Ha et al. 2026, Hsiao & Schneider 2021, van der Vet & Nijveen 2016, Bakker et al. 2023, and Chauhan 2026 were read at section or PDF-page depth; the rest are abstract depth and their claims are capped at `partial`. Per-source status and check dates are in the packet's `synthesis.source_status`.

## What the literature does not settle

- **No shared benchmark or metric.** No retrieved work reports a retraction-discounted nDCG, precision@k, or equivalent ranking metric. Chauhan's R_a is an output-quality score for AI-scientist citations, not a paper-ranking metric, and it is a preprint.
- **No evaluated ranking objective with retraction as a scored term.** Li et al. filter, then rank on citation metrics; whether down-weighting (rather than removing) would outperform filtering is untested.
- **Expressions of concern and corrections are largely untreated.** Most sources discuss retraction as a binary; the intermediate states that a ranker would need are not modelled.
- **Transitive contamination at rank time is unspecified.** Fu & Schneider and Zheng et al. supply auditing methods, but no work folds a citing paper's dependency on a retracted source into a retrieval score.
- **The status-of-record problem is open.** With 3% four-way agreement and a known OpenAlex bug, any benchmark's ground truth needs a documented reconciliation policy.
- **User-facing policy is a product decision.** Filter, annotate, or down-weight are all consistent with the evidence; the literature does not rank them.

**Absence boundary.** The absence claims rest on OpenAlex title/abstract search (4 queries), Crossref bibliographic/title search (3 queries), arXiv title/abstract search (5 queries), and one web query on 2026-12-04, screening top results only. Semantic Scholar was blocked (HTTP 429, keyless) and one OpenAlex exact-phrase query was blocked by the shared-IP rate limit. Non-English literature, paywalled full texts, and non-indexed theses were not screened. Keyword/index coverage cannot prove that no such paper exists; these claims are `partial`.

## Handback

**What the evidence supports.** The problem is real and measured: retracted work is cited, usually without acknowledgement, and the systems researchers use do not reliably surface status. The components of a retraction-aware ranker exist — retraction labels (Crossref/Retraction Watch), citation-intent classification (scite), dependency auditing (Keystone, Zheng et al.), and LLM retrieval of status (Ha et al.). One published system already filters retracted papers before ranking (Li et al. 2025), and one preprint proposes a retraction-aware evaluation score (Chauhan 2026).

**What it cannot support.** It cannot support the claim that "no one has thought about this": Wang (2023), Li et al. (2025), Ha et al. (2026), and Chauhan (2026) are directly on the problem. It also cannot support the claim that a retraction-aware *ranking* model has been validated — no retrieved work evaluates a ranking objective that scores retraction status. And it cannot supply a ground-truth label set: the indexing literature shows the label is contested.

**Decision left to `engineering-research` / the product owner.** Choose the layer (search ranking vs. bibliometric indicator vs. evidence synthesis) and the policy (filter vs. annotate vs. down-weight). Each implies a different evaluation set; the strands are not interchangeable. *Research-only, not for final engineering sign-off.*

```json
{
  "schema": "scholarly-evidence.v1",
  "question": "Which published academic work formulates, implements, or evaluates paper ranking or retrieval that accounts for retraction status, and what adjacent evidence bears on whether such a ranker is feasible?",
  "scope": "field",
  "searches": [
    {
      "id": "oa_phrase",
      "question": "Does any work name or build retraction-aware paper ranking?",
      "index": "openalex",
      "endpoint": "https://api.openalex.org/works",
      "query": "search=retraction aware paper ranking; per-page=10",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 4261,
      "screened": 10,
      "included_source_ids": []
    },
    {
      "id": "oa_rank",
      "question": "Is retraction status used in citation ranking or recommendation?",
      "index": "openalex",
      "endpoint": "https://api.openalex.org/works",
      "query": "search=retraction citation ranking recommendation; per-page=10",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 1987,
      "screened": 10,
      "included_source_ids": []
    },
    {
      "id": "oa_trust",
      "question": "Do trustworthy-search systems account for retraction?",
      "index": "openalex",
      "endpoint": "https://api.openalex.org/works",
      "query": "search=trustworthy scientific search engine retraction; per-page=8",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 770,
      "screened": 8,
      "included_source_ids": ["li2025"]
    },
    {
      "id": "oa_reco",
      "question": "Does citation recommendation consider retracted papers?",
      "index": "openalex",
      "endpoint": "https://api.openalex.org/works",
      "query": "search=retracted papers citation recommendation; per-page=8",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 6973,
      "screened": 8,
      "included_source_ids": []
    },
    {
      "id": "cr_bib",
      "question": "Does Crossref surface a retraction-aware ranking paper?",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works",
      "query": "query.bibliographic=retraction aware paper ranking; rows=6",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 717635,
      "screened": 6,
      "included_source_ids": []
    },
    {
      "id": "cr_rank",
      "question": "Are there retraction-and-ranking titles?",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works",
      "query": "query.title=retraction ranking; rows=6",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 99001,
      "screened": 6,
      "included_source_ids": []
    },
    {
      "id": "cr_reco",
      "question": "Are there retraction-and-citation-recommendation titles?",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works",
      "query": "query.title=retraction citation recommendation; rows=6",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 393163,
      "screened": 6,
      "included_source_ids": []
    },
    {
      "id": "arx_status",
      "question": "Is there an arXiv paper on LLM retraction-status handling?",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query",
      "query": "search_query=ti:\"retraction status\"; max_results=10",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 0,
      "screened": 0,
      "included_source_ids": []
    },
    {
      "id": "arx_retracted",
      "question": "What arXiv work analyses citations to retracted papers?",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query",
      "query": "search_query=all:\"retracted papers\" AND all:citation; max_results=6",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 5577,
      "screened": 6,
      "included_source_ids": []
    },
    {
      "id": "arx_ti",
      "question": "What arXiv titles use 'retraction' in a scholarly-integrity sense?",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query",
      "query": "search_query=ti:\"retraction\"; max_results=25",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 378,
      "screened": 25,
      "included_source_ids": []
    },
    {
      "id": "arx_aware",
      "question": "Does the exact phrase 'retraction-aware' appear on arXiv?",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query",
      "query": "search_query=all:\"retraction-aware\"; max_results=8",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 1,
      "screened": 1,
      "included_source_ids": ["chauhan2026"]
    },
    {
      "id": "arx_tenpub",
      "question": "Which recent review names retraction-aware retrieval as a system class?",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query",
      "query": "search_query=ti:\"How Ten Publishers Retract Research\"; max_results=8",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 1,
      "screened": 1,
      "included_source_ids": ["oppenlaender2026"]
    },
    {
      "id": "ss_rarp",
      "question": "Does Semantic Scholar hold a retraction-aware ranking paper?",
      "index": "semantic-scholar",
      "endpoint": "https://api.semanticscholar.org/graph/v1/paper/search",
      "query": "query=retraction aware paper ranking; limit=8",
      "searched_on": "2026-12-04",
      "status": "blocked",
      "returned": 0,
      "screened": 0,
      "included_source_ids": [],
      "notes": "HTTP 429 Too Many Requests on every attempt (keyless access); no results returned, so this index contributes no coverage."
    },
    {
      "id": "oa_exact",
      "question": "Does OpenAlex index the exact phrase 'retraction-aware' in title/abstract?",
      "index": "openalex",
      "endpoint": "https://api.openalex.org/works",
      "query": "filter=title_and_abstract.search:\"retraction-aware\"; per-page=5",
      "searched_on": "2026-12-04",
      "status": "blocked",
      "returned": 0,
      "screened": 0,
      "included_source_ids": [],
      "notes": "Shared-IP free budget exhausted (HTTP 429, 'Insufficient budget'); exact-phrase coverage on OpenAlex is therefore unverified."
    },
    {
      "id": "web_ddg",
      "question": "Does the open web use 'retraction-aware' for paper ranking?",
      "index": "web",
      "endpoint": "https://html.duckduckgo.com/html/",
      "query": "\"retraction-aware\" paper ranking",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 8,
      "screened": 8,
      "included_source_ids": ["labenbacher2026"]
    }
  ],
  "sources": [
    {
      "id": "li2025",
      "title": "An Approach to Trustworthy Article Ranking by NLP and Multi-Layered Analysis and Optimization",
      "year": 2025,
      "venue": "Algorithms 18(7):408",
      "doi": "10.3390/a18070408",
      "publication_status": "published",
      "read_depth": "pdf-page",
      "locator": "Sec. 4.2-4.3 (pp. 7-8), Sec. 5.5 (p. 16), Eq. (4)",
      "access": "read",
      "relation": "supports",
      "questions": ["Does a retraction-aware paper ranker exist?", "How is retraction handled relative to relevance ranking?"]
    },
    {
      "id": "wang2023",
      "title": "Rising of Retracted Research Works and Challenges in Information Systems: Need New Features for Information Retrieval and Interactions",
      "year": 2023,
      "venue": "Proceedings of the 2023 Conference on Human Information Interaction and Retrieval (CHIIR), pp. 69-82",
      "doi": "10.1145/3576840.3578281",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record W4327909846)",
      "access": "read",
      "relation": "contextual",
      "questions": ["What IR agenda exists for retracted literature?"]
    },
    {
      "id": "chauhan2026",
      "title": "Dead Science Walking: Publication Bias and the AI Scientist Pipeline",
      "year": 2026,
      "venue": "arXiv (cs.CE)",
      "arxiv": "2606.04220",
      "publication_status": "preprint",
      "read_depth": "section",
      "locator": "Sec. 6.2 (Retraction-Aware Evaluation), Eq. (3)",
      "access": "read",
      "relation": "supports",
      "questions": ["Has a retraction-aware scoring metric been proposed?"]
    },
    {
      "id": "ha2026",
      "title": "Web Search Is Not Enough: LLMs Fail to Account for Paper Retraction Status",
      "year": 2026,
      "venue": "Findings of the Association for Computational Linguistics: EMNLP",
      "doi": "10.18653/2026.findings-emnlp.2070",
      "publication_status": "published",
      "read_depth": "pdf-page",
      "locator": "Abstract (p. 1); Sec. 4.1, 4.4; Sec. 7",
      "access": "read",
      "relation": "supports",
      "questions": ["Do LLM citation recommenders use retrieved retraction status?"]
    },
    {
      "id": "labenbacher2026",
      "title": "Performance of AI Tools in Citing Retracted Literature: Content Analysis",
      "year": 2026,
      "venue": "Journal of Medical Internet Research",
      "doi": "10.2196/88766",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record)",
      "access": "read",
      "relation": "supports",
      "questions": ["Can free GenAI literature tools detect or flag retracted papers?"]
    },
    {
      "id": "hsiao2021",
      "title": "Continued use of retracted papers: Temporal trends in citations and (lack of) awareness of retractions shown in citation contexts in biomedicine",
      "year": 2021,
      "venue": "Quantitative Science Studies",
      "doi": "10.1162/qss_a_00155",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Sec. 4.4.1",
      "access": "read",
      "relation": "supports",
      "questions": ["Do post-retraction citations acknowledge the retraction?"]
    },
    {
      "id": "vandervet2016",
      "title": "Propagation of errors in citation networks: a study involving the entire citation network of a widely cited paper published in, and later retracted from, the journal Nature",
      "year": 2016,
      "venue": "Research Integrity and Peer Review",
      "doi": "10.1186/s41073-016-0008-5",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Discussion",
      "access": "read",
      "relation": "supports",
      "questions": ["Do search engines warn about retracted papers?", "How do errors propagate through citations?"]
    },
    {
      "id": "barilan2017",
      "title": "Post retraction citations in context: a case study",
      "year": 2017,
      "venue": "Scientometrics",
      "doi": "10.1007/s11192-017-2242-0",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record)",
      "access": "read",
      "relation": "supports",
      "questions": ["What is the sentiment of citations to retracted papers?"]
    },
    {
      "id": "lu2013",
      "title": "The Retraction Penalty: Evidence from the Web of Science",
      "year": 2013,
      "venue": "Scientific Reports 3:3146",
      "doi": "10.1038/srep03146",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record)",
      "access": "read",
      "relation": "contextual",
      "questions": ["What citation cost does a retraction impose on prior work?"]
    },
    {
      "id": "bakker2023",
      "title": "Reducing the residue of retractions in evidence synthesis: ways to minimise inappropriate citation and use of retracted data",
      "year": 2023,
      "venue": "BMJ Evidence-Based Medicine",
      "doi": "10.1136/bmjebm-2022-111921",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Sec. 'Existing databases and search engines may be enhanced to'",
      "access": "read",
      "relation": "supports",
      "questions": ["What should databases and search engines do about retraction status?"]
    },
    {
      "id": "fu2020",
      "title": "Towards Knowledge Maintenance in Scientific Digital Libraries with the Keystone Framework",
      "year": 2020,
      "venue": "ACM/IEEE Joint Conference on Digital Libraries (JCDL)",
      "doi": "10.1145/3383583.3398514",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record)",
      "access": "read",
      "relation": "contextual",
      "questions": ["Can a citing paper's dependency on an unreliable source be audited?"]
    },
    {
      "id": "zheng2024",
      "title": "Addressing Unreliability Propagation in Scientific Digital Libraries",
      "year": 2024,
      "venue": "ACM/IEEE Joint Conference on Digital Libraries (JCDL)",
      "doi": "10.1145/3677389.3702526",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record)",
      "access": "read",
      "relation": "contextual",
      "questions": ["How can propagated unreliability be detected at scale?"]
    },
    {
      "id": "schneider2023",
      "title": "Assessing the agreement in retraction indexing across 4 multidisciplinary sources: Crossref, Retraction Watch, Scopus, and Web of Science",
      "year": 2023,
      "venue": "International Conference on Science, Technology and Innovation Indicators (STI)",
      "doi": "10.55835/6441e5cae04dbe5586d06a5f",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record)",
      "access": "read",
      "relation": "challenges",
      "questions": ["Do databases agree on which papers are retracted?"]
    },
    {
      "id": "ortega2024",
      "title": "The indexation of retracted literature in seven principal scholarly databases: a coverage comparison of dimensions, OpenAlex, PubMed, Scilit, Scopus, The Lens and Web of Science",
      "year": 2024,
      "venue": "Scientometrics",
      "doi": "10.1007/s11192-024-05034-y",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record)",
      "access": "read",
      "relation": "challenges",
      "questions": ["Which databases index retracted literature most completely?"]
    },
    {
      "id": "hauschke2025",
      "title": "(Non-)retracted academic papers in OpenAlex",
      "year": 2025,
      "venue": "Journal of Information Science",
      "doi": "10.1177/01655515251322478",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record)",
      "access": "read",
      "relation": "challenges",
      "questions": ["Is OpenAlex's retraction flag reliable?"]
    },
    {
      "id": "nicholson2021",
      "title": "scite: A smart citation index that displays the context of citations and classifies their intent using deep learning",
      "year": 2021,
      "venue": "Quantitative Science Studies",
      "doi": "10.1162/qss_a_00146",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record)",
      "access": "read",
      "relation": "contextual",
      "questions": ["Can citation intent be classified as a ranking signal?"]
    },
    {
      "id": "shepperd2023",
      "title": "An analysis of retracted papers in Computer Science",
      "year": 2023,
      "venue": "PLoS ONE",
      "doi": "10.1371/journal.pone.0285383",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract (OpenAlex record)",
      "access": "read",
      "relation": "contextual",
      "questions": ["How are retracted CS papers cited, and what risk do they pose to secondary studies?"]
    },
    {
      "id": "oppenlaender2026",
      "title": "How Ten Publishers Retract Research",
      "year": 2026,
      "venue": "arXiv",
      "arxiv": "2602.19197",
      "publication_status": "preprint",
      "read_depth": "abstract",
      "locator": "Abstract (arXiv); reference list entry for Wang (2023)",
      "access": "read",
      "relation": "contextual",
      "questions": ["Is retraction-aware retrieval an established system class?"]
    }
  ],
  "claims": [
    {
      "id": "c1",
      "kind": "presence",
      "text": "A published system ranks academic search results and includes an explicit removal stage for retracted or predicted-problematic articles before ranking.",
      "status": "verified",
      "support": [
        {"source_id": "li2025", "locator": "Sec. 4.2 (p. 7) and Sec. 4.3 (p. 8)", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c2",
      "kind": "method",
      "text": "In that system the final score is R(a) = alpha*S(a) + (1-alpha)*T(a), with trust T built from citation rank, relative citation impact and journal impact factor; retraction status is not a term in the ranking function and is handled only by the upstream filter.",
      "status": "verified",
      "support": [
        {"source_id": "li2025", "locator": "Sec. 4.3, Eq. (4) (p. 8)", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c3",
      "kind": "result",
      "text": "The filter removed 646 retracted articles from 1,605 retrieved for an example query, and the classifier reached 97% recall for retracted articles but 71% recall for non-retracted articles, i.e. about 29% false positives.",
      "status": "verified",
      "support": [
        {"source_id": "li2025", "locator": "Sec. 5.5 (p. 16)", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c4",
      "kind": "result",
      "text": "In biomedicine, 722 of 13,252 post-retraction citation contexts (5.4%) acknowledged the retraction; 94.6% did not.",
      "status": "verified",
      "support": [
        {"source_id": "hsiao2021", "locator": "Sec. 4.4.1", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c5",
      "kind": "result",
      "text": "With web-search results, LLMs raised correct retraction-status answers on retracted papers from 11.0% to 94.0%, yet still recommended retracted papers without warning in 10.2% of citation-recommendation answers.",
      "status": "verified",
      "support": [
        {"source_id": "ha2026", "locator": "Abstract (p. 1); Sec. 4.1 and 4.4", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c6",
      "kind": "method",
      "text": "A 2026 preprint proposes a retraction-aware evaluation score R_a = 1 - |uncontextualised retracted citations| / max(1, |claim-supporting citations|), computable from Retraction Watch and Crossref metadata.",
      "status": "verified",
      "support": [
        {"source_id": "chauhan2026", "locator": "Sec. 6.2, Eq. (3)", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c7",
      "kind": "background",
      "text": "The authors of a citation-network case study report that Google Scholar, Scopus and Web of Science added no warning to a retracted paper in their experience.",
      "status": "verified",
      "support": [
        {"source_id": "vandervet2016", "locator": "Discussion", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c8",
      "kind": "background",
      "text": "Evidence-synthesis guidance recommends that databases and search engines display retraction status with human- and machine-readable indicators and alert authors who have already cited a retracted paper.",
      "status": "verified",
      "support": [
        {"source_id": "bakker2023", "locator": "Sec. 'Existing databases and search engines may be enhanced to'", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c9",
      "kind": "background",
      "text": "Retraction indexing is inconsistent across databases: only 3% of a 49,924-item union list were flagged by all four of Crossref, Retraction Watch, Scopus and Web of Science; seven-database coverage also diverges; OpenAlex's single is_retracted boolean misclassified papers.",
      "status": "partial",
      "support": [
        {"source_id": "schneider2023", "locator": "Abstract (OpenAlex record)", "relation": "supports", "status": "partial"},
        {"source_id": "ortega2024", "locator": "Abstract (OpenAlex record)", "relation": "supports", "status": "partial"},
        {"source_id": "hauschke2025", "locator": "Abstract (OpenAlex record)", "relation": "supports", "status": "partial"}
      ]
    },
    {
      "id": "c10",
      "kind": "result",
      "text": "Post-retraction citations are overwhelmingly positive or neutral, and a retraction is associated with citation losses of about 6.9% per year across an author's prior work.",
      "status": "partial",
      "support": [
        {"source_id": "barilan2017", "locator": "Abstract (OpenAlex record)", "relation": "supports", "status": "partial"},
        {"source_id": "lu2013", "locator": "Abstract (OpenAlex record)", "relation": "supports", "status": "partial"}
      ]
    },
    {
      "id": "c11",
      "kind": "background",
      "text": "Explicit retraction-awareness in retrieval is an emerging agenda rather than a settled method: a 2023 CHIIR perspective calls for IR features and facets for retractions, and a 2026 preprint describes 'retraction-aware retrieval' as an emerging system class.",
      "status": "partial",
      "support": [
        {"source_id": "wang2023", "locator": "Abstract (OpenAlex record W4327909846)", "relation": "supports", "status": "partial"},
        {"source_id": "oppenlaender2026", "locator": "Abstract (arXiv); reference list entry for Wang (2023)", "relation": "supports", "status": "partial"}
      ]
    },
    {
      "id": "c12",
      "kind": "presence",
      "text": "Citation-intent classification (scite) and unreliability-propagation auditing (Keystone; Zheng et al.) supply components a retraction-aware ranker could use, but neither is a ranking model.",
      "status": "partial",
      "support": [
        {"source_id": "nicholson2021", "locator": "Abstract (OpenAlex record)", "relation": "contextual", "status": "partial"},
        {"source_id": "fu2020", "locator": "Abstract (OpenAlex record)", "relation": "contextual", "status": "partial"},
        {"source_id": "zheng2024", "locator": "Abstract (OpenAlex record)", "relation": "contextual", "status": "partial"}
      ]
    },
    {
      "id": "c13",
      "kind": "absence",
      "text": "No retrieved work defines and evaluates a ranking objective that includes retraction status as a scored term (for example a retraction-discounted nDCG).",
      "status": "partial",
      "support": [],
      "search_ids": ["oa_phrase", "oa_rank", "oa_trust", "oa_reco", "cr_bib", "cr_rank", "cr_reco", "arx_status", "arx_retracted", "arx_ti", "arx_aware", "ss_rarp", "oa_exact", "web_ddg"],
      "boundary": "OpenAlex title/abstract search (4 queries), Crossref bibliographic/title search (3 queries), arXiv title/abstract search (5 queries), and one web query on 2026-12-04, screening top results only; Semantic Scholar blocked (HTTP 429) and one OpenAlex exact-phrase query blocked by rate limit; non-English literature, paywalled full texts, and non-indexed theses were not screened."
    },
    {
      "id": "c14",
      "kind": "absence",
      "text": "No shared benchmark or public ground-truth standard for retraction-aware ranking was found.",
      "status": "partial",
      "support": [],
      "search_ids": ["oa_phrase", "oa_rank", "cr_bib", "cr_rank", "arx_aware", "arx_status", "ss_rarp", "oa_exact", "web_ddg"],
      "boundary": "Same discovery set as c13, 2026-12-04; top results screened; no benchmark registry (e.g. a shared task or dataset paper) surfaced in OpenAlex, Crossref, arXiv or the web query; absence is not proven."
    }
  ],
  "synthesis": {
    "consensus": [
      {
        "claim": "Retracted papers continue to be cited after retraction, and most post-retraction citations do not acknowledge the retraction.",
        "source_ids": ["hsiao2021", "barilan2017", "vandervet2016"],
        "conditions": "Biomedicine and Web of Science/ScienceDirect corpora, retractions from 2014-2021; holds for citation contexts studied, not established for other fields."
      },
      {
        "claim": "The retrieval and search systems researchers commonly use do not reliably surface retraction status.",
        "source_ids": ["vandervet2016", "wang2023", "labenbacher2026"],
        "conditions": "As reported by the authors for Google Scholar, Scopus, Web of Science, and free GenAI literature tools at their study dates; not a controlled audit of every system."
      },
      {
        "claim": "Retraction metadata is inconsistent across scholarly databases.",
        "source_ids": ["schneider2023", "ortega2024", "hauschke2025"],
        "conditions": "Crossref, Retraction Watch, Scopus, Web of Science, Dimensions, OpenAlex, Scilit, The Lens, PubMed, as measured in 2023-2025; abstract-depth only here."
      }
    ],
    "disagreements": [
      {
        "claim": "Whether retraction should be a hard filter, a soft ranking signal, or a display/annotation layer.",
        "sides": [
          {"position": "Filter retracted or predicted-problematic articles out before ranking.", "source_ids": ["li2025"]},
          {"position": "Display and annotate status, and alert citers, rather than exclude papers.", "source_ids": ["bakker2023", "wang2023"]},
          {"position": "Status must change what a citation recommender outputs, not merely be shown.", "source_ids": ["ha2026"]}
        ],
        "resolution": "A cost-sensitive head-to-head on one query set reporting precision/recall, nDCG, and the harm of false positives, since Li et al. already report a 29% false-positive rate for non-retracted papers."
      },
      {
        "claim": "Whether the core failure is detecting retraction status or using it once detected.",
        "sides": [
          {"position": "Models can detect status with web search (94.0%) but fail to use it in citation choices (10.2% unwarned recommendations).", "source_ids": ["ha2026"]},
          {"position": "Free GenAI tools often fail to detect, exclude, or report status at all.", "source_ids": ["labenbacher2026"]}
        ],
        "resolution": "A task-separated evaluation scoring detection, disclosure, and citation choice independently, across the same tool set."
      },
      {
        "claim": "Which database should supply the retraction label.",
        "sides": [
          {"position": "Cross-source disagreement is severe (3% four-way agreement), so no single source is authoritative.", "source_ids": ["schneider2023"]},
          {"position": "Non-selective databases index more retracted literature, though labelling can be inaccurate.", "source_ids": ["ortega2024"]},
          {"position": "OpenAlex's consolidated boolean misclassified papers, so even a broad source is unreliable.", "source_ids": ["hauschke2025"]}
        ],
        "resolution": "A manually validated union list with per-source precision/recall, used as the benchmark's ground truth."
      }
    ],
    "trajectories": [
      {
        "name": "Citation-fate studies",
        "source_ids": ["lu2013", "vandervet2016", "barilan2017", "hsiao2021", "shepperd2023"],
        "change": "Moved from measuring whether retracted work is cited and at what cost (2013-2016) to classifying citation context at database scale (2017-2021) and to field-specific contamination risk (2023)."
      },
      {
        "name": "Retrieval and recommendation",
        "source_ids": ["wang2023", "li2025", "ha2026", "labenbacher2026", "chauhan2026"],
        "change": "Moved from an IR design agenda (2023) to a filter-then-rank implementation (2025), then to LLM citation-recommendation tests (2026) and a retraction-aware evaluation score (2026 preprint); the published ranking layer still excludes retraction from its score."
      },
      {
        "name": "Retraction metadata and indexing",
        "source_ids": ["schneider2023", "ortega2024", "hauschke2025"],
        "change": "Moved from measuring four-source agreement (2023) to seven-database coverage (2024) to documenting a specific OpenAlex consolidation bug (2025), making label reliability the binding constraint."
      }
    ],
    "open_questions": [
      "No shared benchmark, dataset, or ranking metric (e.g. retraction-discounted nDCG) exists for retraction-aware ranking.",
      "Whether down-weighting retraction status in a ranking score beats hard filtering has not been tested.",
      "Expressions of concern and corrections are not modelled as intermediate states.",
      "No method folds a citing paper's dependency on a retracted source into a retrieval score at rank time.",
      "The status-of-record problem is unresolved: database agreement is low and at least one major index had a retraction-flag bug.",
      "The user-facing policy choice (filter, annotate, or down-weight) is a product decision the evidence does not rank."
    ],
    "source_status": [
      {"source_id": "li2025", "status": "published", "checked_on": "2026-12-04", "note": "Open access; PDF read."},
      {"source_id": "wang2023", "status": "published", "checked_on": "2026-12-04", "note": "ACM CHIIR; abstract read."},
      {"source_id": "chauhan2026", "status": "preprint", "checked_on": "2026-12-04", "note": "arXiv:2606.04220; not peer reviewed."},
      {"source_id": "ha2026", "status": "published", "checked_on": "2026-12-04", "note": "ACL Anthology PDF read."},
      {"source_id": "labenbacher2026", "status": "published", "checked_on": "2026-12-04", "note": "JMIR; abstract read."},
      {"source_id": "hsiao2021", "status": "published", "checked_on": "2026-12-04", "note": "PMC9520488; section read."},
      {"source_id": "vandervet2016", "status": "published", "checked_on": "2026-12-04", "note": "PMC5793988; Discussion read."},
      {"source_id": "barilan2017", "status": "published", "checked_on": "2026-12-04", "note": "Abstract read."},
      {"source_id": "lu2013", "status": "published", "checked_on": "2026-12-04", "note": "Abstract read."},
      {"source_id": "bakker2023", "status": "published", "checked_on": "2026-12-04", "note": "PMC10982619; recommendations section read."},
      {"source_id": "fu2020", "status": "published", "checked_on": "2026-12-04", "note": "Abstract read."},
      {"source_id": "zheng2024", "status": "published", "checked_on": "2026-12-04", "note": "Abstract read."},
      {"source_id": "schneider2023", "status": "published", "checked_on": "2026-12-04", "note": "Abstract read."},
      {"source_id": "ortega2024", "status": "published", "checked_on": "2026-12-04", "note": "Abstract read."},
      {"source_id": "hauschke2025", "status": "published", "checked_on": "2026-12-04", "note": "Abstract read."},
      {"source_id": "nicholson2021", "status": "published", "checked_on": "2026-12-04", "note": "Abstract read."},
      {"source_id": "shepperd2023", "status": "published", "checked_on": "2026-12-04", "note": "Abstract read."},
      {"source_id": "oppenlaender2026", "status": "preprint", "checked_on": "2026-12-04", "note": "arXiv:2602.19197; abstract read."}
    ]
  },
  "handback": {
    "decision": "Decide whether to build a retraction-aware ranking layer, and at which layer (search ranking, bibliometric indicator, or evidence synthesis) with which policy (filter, annotate, or down-weight).",
    "can_support": "The problem is measured and real: retracted work is cited without acknowledgement, and common retrieval/LLM tools do not reliably surface status. Components exist (retraction labels, citation-intent classification, dependency auditing, LLM status retrieval), one published system filters retracted papers before ranking, and one preprint proposes a retraction-aware evaluation score.",
    "cannot_support": "It cannot support the claim that no one has addressed the problem (Wang 2023, Li et al. 2025, Ha et al. 2026, and Chauhan 2026 do), nor that a retraction-aware ranking model has been validated with ranking metrics, nor a reliable ground-truth label set, since database agreement is low and at least one major index mislabels retractions."
  }
}
```
