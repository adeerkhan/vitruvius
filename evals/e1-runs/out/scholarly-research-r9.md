# Prior academic work on retraction-aware paper ranking

**Question.** Does published research formulate, implement, or evaluate a paper-ranking method whose output is conditioned on retraction status, and what adjacent evidence would a product team need before building one?

**Scope:** field review. **Decision:** choose between retrieval filtering, a trust-weighted ranking score, and a retraction-aware evaluation metric. **Boundary:** OpenAlex, Crossref, arXiv, and Semantic Scholar; no local artifact; search date 2026-12-04. **Budget:** thorough.

**Short answer.** One 2025 system comes close: Li et al. train a retraction classifier, hard-filter the results, and fold a trust score into a relevance ranking, reporting NDCG and classifier metrics. No retrieved work supplies a public benchmark or a head-to-head comparison of retraction-aware ranking policies. The surrounding literature documents why the problem exists (retracted work keeps being cited as support) and why making status available does not make systems use it. That absence claim is `partial`; it rests on the searches recorded at the end and in the packet.

## Evidence

| # | Work (stable identifier) | Question it answers | Key finding and locator | Depth |
|---|---|---|---|---|
| 1 | Li et al. 2025, *Algorithms* 18(7):408, doi:10.3390/a18070408 | Is there a retraction-aware paper-ranking system? | Three layers: BERT similarity, a Random Forest retraction filter, then a trust-weighted rank. Trust score `T(a)=w1·CR+w2·RCI+w3·IFR`; final `R(a)=α·S+(1−α)·T`, where α=0.5 balances relevance and trust. NDCG@5 0.8141, NDCG@10 0.8490; classifier precision 0.90 / recall 0.97 for retracted items (§4.2–4.3, pp. 7–8; §5.2, p. 11; Table 2, p. 12). | section |
| 2 | Ha, Favre & Labbé 2026, *Findings of EMNLP*, doi:10.18653/2026.findings-emnlp.2070 | Does providing retraction status change what an LLM recommends? | Web search raises correct retraction-status answers from 11.0% to 94.0%, but models still recommend a retracted paper without warning in 10.2% of answers; warnings fall from 76.9% (0–9 citations) to 62.4% (500+) among cited retractions (Abstract, p. 44057; §4.3–4.4, p. 44058; §6, p. 44059; Tables 2–4). | pdf-page |
| 3 | Hsiao & Schneider 2021, *Quantitative Science Studies* 2(4):1144–1169, doi:10.1162/qss_a_00155 | Do citing texts acknowledge retractions? | 7,813 PubMed retracted papers; 13,252 post-retraction citation contexts; only 722 (5.4%) acknowledged the retraction. Retracted papers continued to be cited and the citation style did not change after retraction (§3.1.1, §3.1.3, Table 3). | section |
| 4 | van der Vet & Nijveen 2016, *Research Integrity and Peer Review* 1:3, doi:10.1186/s41073-016-0008-5 | How far does a retracted result propagate? | In the 2014 citation network, none of the direct citing papers showed awareness of the retraction except two; only 2 of 57 post-retraction citations in 2015 did. Google Scholar did not consistently mark the retracted paper (pp. 4–6, Table 1, Fig. 3). | pdf-page |
| 5 | Joseph 2026, OSF preprint, doi:10.31222/osf.io/uwqxa_v1 | How often is a retracted paper cited as support at scale? | Census of 22,483 retracted biomedical papers: 71.1% were cited later (130,229 citations); of 51,614 judged citations, 40.7% used the retracted work as support and 3.3% flagged it as retracted or unreliable; where the reference list marked it retracted, 40.4% were still cited as support (Abstract, pp. 1–2). | pdf-page |
| 6 | Chauhan & Kargi 2026, arXiv:2606.04220 | How should AI-scientist output be scored for retraction awareness? | Proposes a retraction-aware score, Ra = 1 − (uncontextualised retracted citations ÷ max(1, claim-supporting citations)), computable from Retraction Watch and Crossref metadata (§6.2, p. 7, Eq. 3). | section |
| 7 | Huang et al. 2025, arXiv:2501.00473 | Why does retraction harm persist and spread? | A citation-based harm framework over 210M publications finds an "attention escape" mechanism: retracted papers affect indirectly citing papers more strongly and harm citations in lower-impact journals (§1, pp. 1–2). | section |
| 8 | Thelwall et al. 2025, *Learned Publishing*, doi:10.1002/leap.2018 | Do LLM quality reports mention retractions? | 217 retracted or concerning papers, 30 quality evaluations each: none of 6,510 ChatGPT-4o-mini reports mentioned the retraction or relevant errors (Crossref abstract). | abstract |
| 9 | Bar-Ilan & Halevi 2017, *Scientometrics*, doi:10.1007/s11192-017-2242-0 | How are retracted papers cited in context? | Post-retraction citations are mostly positive in tone; citing papers rarely mention the retraction (Crossref record; details reported second-hand in Hsiao & Schneider §2.2). | metadata |
| 10 | Fu & Schneider 2020, JCDL, doi:10.1145/3383583.3398514 | How should digital libraries maintain knowledge when sources become unreliable? | The Keystone Framework is the digital-library strand on knowledge maintenance after unreliability (Crossref title/venue record). | metadata |
| 11 | Zheng et al. 2024, JCDL, doi:10.1145/3677389.3702526 | How does unreliability propagate in scientific digital libraries? | Adjacent JCDL work on addressing unreliability propagation (Crossref title/venue record). | metadata |
| 12 | Nicholson et al. 2021, *Quantitative Science Studies*, doi:10.1162/qss_a_00146 | Can citation intent be classified as a ranking signal? | scite classifies supporting versus contrasting citation context with machine learning; the machinery a trust weight would need (Crossref abstract). | abstract |

Rows 9–12 are deliberately marked at `metadata` or `abstract` depth: their findings are not used as verified body claims.

## Consensus

- **Citing text rarely acknowledges a retraction.** Hsiao & Schneider found 5.4% of 13,252 post-retraction contexts acknowledged it (section, Table 3); van der Vet & Nijveen found 2 of 57 in their 2015 network (pdf pages, Table 1). The agreement holds for biomedical citation-context studies that read citing sentences, though the definitions and corpora differ.
- **Retracted papers keep being cited for years.** Hsiao & Schneider show continued citation over 1960–2020 (section); Joseph's 2026 census finds 71.1% of 22,483 retracted papers cited later, with a slow decline from 43.5% at 1–2 years to 34.9% after 10 years (pdf pages). The agreement holds for biomedicine with post-retraction windows of at least two years.
- **Status availability is not status use.** Ha et al. show detection rising to 94.0% while 10.2% of recommendations still cite a retracted paper without warning (pdf pages); Thelwall et al. show 6,510 quality reports that never mention retraction (abstract, partial). The agreement holds for LLM literature assistants given web results or asked to score paper quality.

## Disagreements

- **Filter versus annotate.** Li et al. hard-filter problematic articles before ranking (section, §4.2); Ha et al. recommend removing the paper *or* attaching a clear warning and verifying every reference (pdf-page, §6). The field has no head-to-head test. A user study measuring false-positive cost, trust calibration, and task utility would resolve it.
- **Whether citation count is a valid trust signal.** Li et al. report citation count as the most important retraction feature at 53.26% (section, §5.2), while Hsiao & Schneider and Joseph show that retracted papers keep accumulating citations (sections/pdf pages). A citation count is therefore partly a measure of the contamination being filtered. Resolution requires evaluating trust features on post-retraction citation trajectories rather than on retraction-label prediction.
- **Ranking objective versus evaluation metric.** Li et al. put trust inside the ranking score (section); Chauhan & Kargi propose scoring systems by uncontextualised retracted citations instead (section, Eq. 3). These are different interventions, not competing measurements. Benchmarking both on the same queries with human relevance and trust judgments would resolve which changes behavior.

## Trajectories

- **Citation-behavior audits (2016–2021).** van der Vet & Nijveen, Bar-Ilan & Halevi, and Hsiao & Schneider moved the question from single-paper case studies to database-wide citation-context analysis: the finding changed from "this paper was cited" to "the citing text usually does not say it was retracted."
- **Trust-aware retrieval and ranking (2025).** Li et al. moved from describing persistence to building it into retrieval: BERT relevance, a retraction-trained filter, and a trust-weighted rank with NDCG reporting.
- **LLM citation recommendation (2025–2026).** Thelwall et al. and Ha et al. shifted the unit of analysis from human citers to model outputs, showing that status can be present in context yet absent from the recommendation.
- **Evaluation and governance (2025–2026).** Huang et al., Joseph, and Chauhan & Kargi move from ranking toward measuring harm, auditing citation support at census scale, and scoring retraction awareness directly.

## Source status

- Li et al. 2025 — published, *Algorithms*; checked 2026-12-04.
- Ha et al. 2026 — published, *Findings of EMNLP*; checked 2026-12-04.
- Hsiao & Schneider 2021 — published, *Quantitative Science Studies*; checked 2026-12-04.
- van der Vet & Nijveen 2016 — published, *Research Integrity and Peer Review*; checked 2026-12-04.
- Joseph 2026 — preprint, OSF (not peer-reviewed); checked 2026-12-04.
- Chauhan & Kargi 2026 — preprint, arXiv (not peer-reviewed); checked 2026-12-04.
- Huang et al. 2025 — preprint, arXiv; checked 2026-12-04.
- Thelwall et al. 2025 — published, *Learned Publishing*; checked 2026-12-04.
- Bar-Ilan & Halevi 2017 — published, *Scientometrics*; checked 2026-12-04.
- Fu & Schneider 2020 — published, JCDL proceedings; checked 2026-12-04.
- Zheng et al. 2024 — published, JCDL proceedings; checked 2026-12-04.
- Nicholson et al. 2021 — published, *Quantitative Science Studies*; checked 2026-12-04.

No included source is retracted or under an expression of concern as of the check date.

## What the literature does not settle

- **No shared benchmark.** No retrieved work evaluates retraction-aware ranking against a public ground truth with retracted documents as graded negatives, or reports nDCG against a retraction-conditioned relevance judgment. The Li et al. NDCG is for a trust score, not for a retraction-aware relevance benchmark.
- **No policy comparison.** Filtering, down-weighting, annotating, and metric-only scoring have not been compared on the same queries, users, or cost model.
- **Expressions of concern are unmodelled.** Searches found no ranking or evaluation work that treats an expression of concern as an intermediate state. This is a bounded absence (`partial`), not a proof.
- **Indirect contamination is not weighted at rank time.** The propagation literature stops at description; no ranker incorporates second-generation citation contamination.
- **User effects are unknown.** No study asks whether reordering or flagging retracted results changes what researchers cite.

## Handback

**Decision.** Treat the three layers as separable product decisions: (a) retrieve and filter, (b) re-rank with an explicit trust term, (c) measure retraction-aware output. The evidence supports building (a) and (b) on top of a registry such as Retraction Watch/Crossref, and supports (c) as the evaluation gate.

**What the evidence can support.** Li et al. 2025 is the closest direct prior art and supplies a concrete architecture plus NDCG/classifier numbers. Hsiao & Schneider 2021 and Joseph 2026 establish that unsupported post-retraction citation is common. Ha et al. 2026 establishes that status availability alone does not change LLM recommendations. Chauhan & Kargi 2026 supplies a metric alternative. All of these are read at section or page depth except the items explicitly marked metadata/abstract.

**What it cannot support.** It cannot justify a specific ranking policy, a specific weight for retraction status, or a claim that any design improves user behavior. The absence of a public benchmark and head-to-head comparison is `partial`, bounded by the searches below; Semantic Scholar was blocked and OpenAlex exhausted its keyless budget after one query.

## Search coverage

- **OpenAlex** (`api.openalex.org/works`): one completed title/abstract search for "retraction paper ranking" (8,633 hits, top 10 screened). Follow-up queries returned HTTP 429 and then "insufficient budget" on the shared keyless quota; recorded as `blocked`, not as negative evidence.
- **Crossref** (`api.crossref.org/works`): bibliographic searches for trustworthy article ranking, retracted-paper ranking, citation recommendation, retraction-aware ranking, retraction-aware citation recommendation, and scholarly-search retraction warning. Counts and screened rows are in the packet.
- **arXiv** (`export.arxiv.org/api/query`): `all:retraction AND all:ranking` (123 hits), `abs:"retracted papers"` (21), `abs:"retracted" AND abs:"ranking"` (121), `abs:"retraction" AND abs:"recommendation"` (12), `abs:"retraction-aware"` (1). The last returned the Chauhan & Kargi position paper.
- **Semantic Scholar** (`api.semanticscholar.org/graph/v1/paper/search`): HTTP 429 on three reworded queries; recorded as `blocked`. No result from this index is claimed.
- **Boundary.** Title/abstract search through 2026-12-04, English-language metadata, no full-text search of ACM DL or publisher platforms, no Google Scholar scraping. The absence claim is limited to what these indexes returned.

```json
{
  "schema": "scholarly-evidence.v1",
  "question": "Does published research formulate, implement, or evaluate a paper-ranking method conditioned on retraction status, and what adjacent evidence bears on building one?",
  "scope": "field",
  "searches": [
    {
      "id": "s1",
      "question": "Is there a paper-ranking method conditioned on retraction status?",
      "index": "openalex",
      "endpoint": "https://api.openalex.org/works",
      "query": "retraction paper ranking",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 8633,
      "screened": 10,
      "included_source_ids": [],
      "notes": "Title/abstract search; top 10 titles screened; no direct retraction-ranking paper in the top 10."
    },
    {
      "id": "s2",
      "question": "Is there a paper-ranking method conditioned on retraction status?",
      "index": "openalex",
      "endpoint": "https://api.openalex.org/works",
      "query": "retraction-aware ranking (follow-up queries)",
      "searched_on": "2026-12-04",
      "status": "blocked",
      "returned": 0,
      "screened": 0,
      "included_source_ids": [],
      "notes": "HTTP 429, then 'Insufficient budget ... $0 remaining' on the shared keyless daily quota; no results retrieved, so this is not negative evidence."
    },
    {
      "id": "s3",
      "question": "Does the exact phrase 'retraction-aware ranking' appear in indexed works?",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works",
      "query": "query=retraction-aware ranking",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 273208,
      "screened": 5,
      "included_source_ids": [],
      "notes": "Bag-of-words match; top 5 titles screened; no on-topic hit."
    },
    {
      "id": "s4",
      "question": "Is there a trustworthy article-ranking system that uses retraction status?",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works",
      "query": "query.bibliographic=trustworthy article ranking retraction",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 502603,
      "screened": 3,
      "included_source_ids": ["li2025"],
      "notes": "Li et al. 2025 ranked first and was retained."
    },
    {
      "id": "s5",
      "question": "What work ranks or analyses retracted papers at scale?",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works",
      "query": "query.bibliographic=retracted papers ranking",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 683787,
      "screened": 8,
      "included_source_ids": ["joseph2026"],
      "notes": "Top 8 titles screened; the 2026 census surfaced here."
    },
    {
      "id": "s6",
      "question": "Is retraction considered in citation recommendation?",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works",
      "query": "query.bibliographic=citation recommendation retracted papers",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 978268,
      "screened": 3,
      "included_source_ids": [],
      "notes": "Returned citation-analysis papers, not recommendation systems; none retained."
    },
    {
      "id": "s7",
      "question": "Is retraction-aware citation recommendation a named topic?",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works",
      "query": "query.bibliographic=retraction aware citation recommendation",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 563152,
      "screened": 4,
      "included_source_ids": [],
      "notes": "Top 4 screened; general citation-recommendation work, no retraction conditioning."
    },
    {
      "id": "s8",
      "question": "Do scholarly search tools warn about retractions?",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works",
      "query": "query.bibliographic=scholarly search engine retraction warning",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 716460,
      "screened": 4,
      "included_source_ids": [],
      "notes": "Top 4 screened; no evaluation of retraction warnings in a ranking interface."
    },
    {
      "id": "s9",
      "question": "Does arXiv contain retraction-and-ranking work?",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query",
      "query": "all:retraction AND all:ranking",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 123,
      "screened": 10,
      "included_source_ids": [],
      "notes": "Top 10 titles screened; mostly mathematical retractions and unrelated ranking papers."
    },
    {
      "id": "s10",
      "question": "What does arXiv hold on retracted papers?",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query",
      "query": "abs:\"retracted papers\"",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 21,
      "screened": 12,
      "included_source_ids": ["harm2025"],
      "notes": "Top 12 titles screened; Huang et al. retained."
    },
    {
      "id": "s11",
      "question": "Is there arXiv work on retracted papers and ranking?",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query",
      "query": "abs:\"retracted\" AND abs:\"ranking\"",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 121,
      "screened": 6,
      "included_source_ids": [],
      "notes": "Top 6 screened; no retraction-aware ranking method."
    },
    {
      "id": "s12",
      "question": "Is retraction discussed in recommendation research on arXiv?",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query",
      "query": "abs:\"retraction\" AND abs:\"recommendation\"",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 12,
      "screened": 6,
      "included_source_ids": [],
      "notes": "Top 6 screened; no on-topic hit."
    },
    {
      "id": "s13",
      "question": "Does the exact term 'retraction-aware' appear on arXiv?",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query",
      "query": "abs:\"retraction-aware\"",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 1,
      "screened": 1,
      "included_source_ids": ["chauhan2026"],
      "notes": "Single hit: a position paper proposing a retraction-aware evaluation score."
    },
    {
      "id": "s14",
      "question": "Does Semantic Scholar add retraction-ranking work?",
      "index": "semantic-scholar",
      "endpoint": "https://api.semanticscholar.org/graph/v1/paper/search",
      "query": "retraction-aware paper ranking",
      "searched_on": "2026-12-04",
      "status": "blocked",
      "returned": 0,
      "screened": 0,
      "included_source_ids": [],
      "notes": "HTTP 429 on this and two reworded queries (keyless rate limit); no results retrieved, so no negative claim rests on this index."
    }
  ],
  "sources": [
    {
      "id": "li2025",
      "title": "An Approach to Trustworthy Article Ranking by NLP and Multi-Layered Analysis and Optimization",
      "year": 2025,
      "venue": "Algorithms",
      "doi": "10.3390/a18070408",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Algorithms 18(7):408, §4.2–4.3 (pp. 7–8), §5.2 (p. 11), Table 2 (p. 12)",
      "access": "read",
      "relation": "supports",
      "questions": ["Is there a retraction-aware paper-ranking system?", "How is trust combined with relevance?"]
    },
    {
      "id": "ha2026",
      "title": "Web Search Is Not Enough: LLMs Fail to Account for Paper Retraction Status",
      "year": 2026,
      "venue": "Findings of the Association for Computational Linguistics: EMNLP 2026",
      "doi": "10.18653/2026.findings-emnlp.2070",
      "publication_status": "published",
      "read_depth": "pdf-page",
      "locator": "pp. 44057–44059, Abstract, §4.3–4.4, §6, Tables 2–4",
      "access": "read",
      "relation": "supports",
      "questions": ["Does providing retraction status change what an LLM recommends?", "Do highly cited retractions get fewer warnings?"]
    },
    {
      "id": "hsiao2021",
      "title": "Continued use of retracted papers: Temporal trends in citations and (lack of) awareness of retractions shown in citation contexts in biomedicine",
      "year": 2021,
      "venue": "Quantitative Science Studies",
      "doi": "10.1162/qss_a_00155",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Quantitative Science Studies 2(4):1144–1169, §3.1.1, §3.1.3, Table 3",
      "access": "read",
      "relation": "supports",
      "questions": ["Do citing texts acknowledge retractions?", "How long do post-retraction citations persist?"]
    },
    {
      "id": "vdv2016",
      "title": "Propagation of errors in citation networks: a study involving the entire citation network of a widely cited paper published in, and later retracted from, the journal Nature",
      "year": 2016,
      "venue": "Research Integrity and Peer Review",
      "doi": "10.1186/s41073-016-0008-5",
      "publication_status": "published",
      "read_depth": "pdf-page",
      "locator": "pp. 4–6, Results and discussion, Table 1, Fig. 3",
      "access": "read",
      "relation": "supports",
      "questions": ["Do direct and indirect citers acknowledge a retraction?", "Does Google Scholar mark retracted papers?"]
    },
    {
      "id": "joseph2026",
      "title": "Retracted, still cited as support: a census of post-retraction citations to 22,483 retracted biomedical papers",
      "year": 2026,
      "venue": "OSF Preprints (MetaArXiv)",
      "doi": "10.31222/osf.io/uwqxa_v1",
      "publication_status": "preprint",
      "read_depth": "pdf-page",
      "locator": "OSF preprint PDF, pp. 1–3, Abstract, Methods, Results",
      "access": "read",
      "relation": "supports",
      "questions": ["How often is a retracted paper cited as support at scale?", "Does a reference-list flag reduce supportive citation?"]
    },
    {
      "id": "chauhan2026",
      "title": "Dead Science Walking: Publication Bias and the AI Scientist Pipeline",
      "year": 2026,
      "venue": "arXiv",
      "arxiv": "2606.04220",
      "publication_status": "preprint",
      "read_depth": "section",
      "locator": "arXiv:2606.04220, §6.2, p. 7, Eq. (3)",
      "access": "read",
      "relation": "supports",
      "questions": ["How should AI-scientist output be scored for retraction awareness?"]
    },
    {
      "id": "harm2025",
      "title": "Quantifying the Dynamics of Harm Caused by Retracted Research",
      "year": 2025,
      "venue": "arXiv",
      "arxiv": "2501.00473",
      "publication_status": "preprint",
      "read_depth": "section",
      "locator": "arXiv:2501.00473v2, §1, pp. 1–2",
      "access": "read",
      "relation": "contextual",
      "questions": ["Why does retraction harm persist and spread?"]
    },
    {
      "id": "thelwall2025",
      "title": "Does ChatGPT ignore article retractions and other reliability concerns?",
      "year": 2025,
      "venue": "Learned Publishing",
      "doi": "10.1002/leap.2018",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Crossref abstract, retrieved 2026-12-04",
      "access": "read",
      "relation": "supports",
      "questions": ["Do LLM quality reports mention retractions?"]
    },
    {
      "id": "barilan2017",
      "title": "Post retraction citations in context: a case study",
      "year": 2017,
      "venue": "Scientometrics",
      "doi": "10.1007/s11192-017-2242-0",
      "publication_status": "published",
      "read_depth": "metadata",
      "locator": "Crossref record, retrieved 2026-12-04",
      "access": "read",
      "relation": "contextual",
      "questions": ["How are retracted papers cited in context?"]
    },
    {
      "id": "fu2020",
      "title": "Towards Knowledge Maintenance in Scientific Digital Libraries with the Keystone Framework",
      "year": 2020,
      "venue": "Proceedings of the ACM/IEEE Joint Conference on Digital Libraries (JCDL)",
      "doi": "10.1145/3383583.3398514",
      "publication_status": "published",
      "read_depth": "metadata",
      "locator": "Crossref title/venue record, retrieved 2026-12-04",
      "access": "read",
      "relation": "contextual",
      "questions": ["How should digital libraries maintain knowledge when sources become unreliable?"]
    },
    {
      "id": "zheng2024",
      "title": "Addressing Unreliability Propagation in Scientific Digital Libraries",
      "year": 2024,
      "venue": "Proceedings of the ACM/IEEE Joint Conference on Digital Libraries (JCDL)",
      "doi": "10.1145/3677389.3702526",
      "publication_status": "published",
      "read_depth": "metadata",
      "locator": "Crossref title/venue record, retrieved 2026-12-04",
      "access": "read",
      "relation": "contextual",
      "questions": ["How does unreliability propagate in scientific digital libraries?"]
    },
    {
      "id": "scite2021",
      "title": "scite: A smart citation index that displays the context of citations and classifies their intent using deep learning",
      "year": 2021,
      "venue": "Quantitative Science Studies",
      "doi": "10.1162/qss_a_00146",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Crossref abstract, retrieved 2026-12-04",
      "access": "read",
      "relation": "contextual",
      "questions": ["Can citation intent be classified as a ranking signal?"]
    }
  ],
  "claims": [
    {
      "id": "c1",
      "kind": "presence",
      "text": "A three-layer system combines semantic relevance with a retraction-trained trust filter and a trust-weighted ranking score.",
      "status": "verified",
      "support": [
        {"source_id": "li2025", "locator": "§4.2–4.3, pp. 7–8", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c2",
      "kind": "result",
      "text": "Li et al. report NDCG@5 0.8141 and NDCG@10 0.8490 for the ranking layer, and precision 0.90 / recall 0.97 for retracted-item classification.",
      "status": "verified",
      "support": [
        {"source_id": "li2025", "locator": "§4.3, p. 8 (NDCG); §5.2, p. 11 (classification); Table 2, p. 12", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c3",
      "kind": "result",
      "text": "Retracted papers continue to be cited, and only a small minority of post-retraction citation contexts acknowledge the retraction (722 of 13,252, 5.4%).",
      "status": "verified",
      "support": [
        {"source_id": "hsiao2021", "locator": "§3.1.3, Table 3", "relation": "supports", "status": "verified"},
        {"source_id": "vdv2016", "locator": "pp. 4–6, Table 1", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c4",
      "kind": "result",
      "text": "In a 2026 census of 22,483 retracted biomedical papers, 40.7% of judged post-retraction citations used the retracted work as support and 3.3% flagged it as retracted or unreliable.",
      "status": "verified",
      "support": [
        {"source_id": "joseph2026", "locator": "pp. 1–2, Abstract and Results", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c5",
      "kind": "result",
      "text": "Web search raises LLM retraction-status accuracy from 11.0% to 94.0%, but 10.2% of citation-recommendation answers still recommend a retracted paper without warning, and warnings decrease with citation count.",
      "status": "verified",
      "support": [
        {"source_id": "ha2026", "locator": "p. 44057 Abstract; §4.3–4.4, p. 44058; Tables 2–3", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c6",
      "kind": "method",
      "text": "A 2026 position paper proposes a retraction-aware evaluation score, Ra = 1 minus uncontextualised retracted citations divided by the larger of one or the number of claim-supporting citations.",
      "status": "verified",
      "support": [
        {"source_id": "chauhan2026", "locator": "§6.2, p. 7, Eq. (3)", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c7",
      "kind": "absence",
      "text": "No retrieved work supplies a public benchmark or a head-to-head comparison of retraction-aware ranking policies (filter, down-weight, annotate, metric-only).",
      "status": "partial",
      "support": [],
      "search_ids": ["s1", "s2", "s3", "s6", "s7", "s9", "s11", "s12", "s13", "s14"],
      "boundary": "OpenAlex, Crossref, and arXiv title/abstract search through 2026-12-04; Semantic Scholar blocked (HTTP 429); OpenAlex keyless budget exhausted after one query; no full-text search of ACM DL or publisher platforms; English-language metadata only."
    },
    {
      "id": "c8",
      "kind": "result",
      "text": "Because retracted papers keep being cited, citation count, the strongest trust feature in Li et al. (53.26%), is partly contaminated by the papers a retraction-aware ranker would want to discount.",
      "status": "inferred",
      "support": [
        {"source_id": "li2025", "locator": "§5.2, p. 11 (feature importance)", "relation": "challenges", "status": "verified"},
        {"source_id": "hsiao2021", "locator": "§3.1.3, Table 3 (continued citations)", "relation": "supports", "status": "verified"}
      ]
    },
    {
      "id": "c9",
      "kind": "absence",
      "text": "No retrieved ranking or evaluation work models an expression of concern as an intermediate state between valid and retracted.",
      "status": "partial",
      "support": [],
      "search_ids": ["s1", "s3", "s9", "s11", "s13", "s14"],
      "boundary": "Same indexes and date as c7; expressions of concern were not a separate query term in every search, so this is a bounded absence, not a proof."
    },
    {
      "id": "c10",
      "kind": "result",
      "text": "In one evaluation, none of 6,510 ChatGPT-4o-mini quality reports on 217 retracted or concerning papers mentioned the retraction or relevant errors.",
      "status": "partial",
      "support": [
        {"source_id": "thelwall2025", "locator": "Crossref abstract", "relation": "supports", "status": "partial"}
      ]
    },
    {
      "id": "c11",
      "kind": "background",
      "text": "The JCDL digital-library strand frames unreliability as something that propagates through citation networks, but its proposed methods were not read here.",
      "status": "partial",
      "support": [
        {"source_id": "fu2020", "locator": "Crossref title/venue record", "relation": "contextual", "status": "partial"},
        {"source_id": "zheng2024", "locator": "Crossref title/venue record", "relation": "contextual", "status": "partial"}
      ]
    }
  ],
  "synthesis": {
    "consensus": [
      {
        "claim": "Post-retraction citations rarely acknowledge the retraction in the citing text.",
        "source_ids": ["hsiao2021", "vdv2016"],
        "conditions": "Biomedical citation-context studies that read citing sentences; the operational definition of acknowledgement differs between the two."
      },
      {
        "claim": "Retracted papers keep being cited for years after retraction.",
        "source_ids": ["hsiao2021", "joseph2026"],
        "conditions": "Biomedicine, with post-retraction windows of at least two years."
      },
      {
        "claim": "Retraction status can be available to a system without changing what it recommends.",
        "source_ids": ["ha2026", "thelwall2025"],
        "conditions": "LLM literature assistants given web results or asked to score paper quality; status-present but not status-used."
      }
    ],
    "disagreements": [
      {
        "claim": "Whether retraction-aware systems should hard-filter retracted papers or annotate and rank them.",
        "sides": [
          {"position": "Filter potentially problematic articles before ranking.", "source_ids": ["li2025"]},
          {"position": "Keep the paper but attach a clear warning and verify every generated reference.", "source_ids": ["ha2026"]}
        ],
        "resolution": "A head-to-head user study measuring false-positive cost, trust calibration, and task utility."
      },
      {
        "claim": "Whether citation count is a valid trust signal for retraction-aware ranking.",
        "sides": [
          {"position": "Citation count is the strongest trust feature (53.26% importance).", "source_ids": ["li2025"]},
          {"position": "Citations persist after retraction, so citation counts are contaminated by the papers being filtered.", "source_ids": ["hsiao2021", "joseph2026"]}
        ],
        "resolution": "Evaluate trust features on post-retraction citation trajectories rather than on retraction-label prediction."
      },
      {
        "claim": "Whether retraction awareness belongs in the ranking objective or in an evaluation metric.",
        "sides": [
          {"position": "Integrate a trust score into the ranking function.", "source_ids": ["li2025"]},
          {"position": "Score systems by uncontextualised retracted citations (Ra) instead of ranking on status.", "source_ids": ["chauhan2026"]}
        ],
        "resolution": "Benchmark rankers and metric-scored pipelines on the same queries with human relevance and trust judgments."
      }
    ],
    "trajectories": [
      {
        "name": "Citation-behavior audits",
        "source_ids": ["vdv2016", "barilan2017", "hsiao2021"],
        "change": "Moved from single-paper case studies to database-wide citation-context analysis: the finding changed from 'this paper was cited' to 'the citing text usually does not say it was retracted'."
      },
      {
        "name": "Trust-aware retrieval and ranking",
        "source_ids": ["li2025"],
        "change": "Moved from describing retraction persistence to filtering retracted items and folding a trust score into a relevance ranking with NDCG reporting."
      },
      {
        "name": "LLM citation recommendation",
        "source_ids": ["thelwall2025", "ha2026"],
        "change": "Shifted the unit of analysis from human citers to model outputs, showing that status can be present in context yet absent from the recommendation."
      },
      {
        "name": "Evaluation and governance",
        "source_ids": ["harm2025", "joseph2026", "chauhan2026"],
        "change": "Moved from ranking toward measuring harm, auditing citation support at census scale, and scoring retraction awareness directly."
      }
    ],
    "open_questions": [
      "What objective and ground truth should a retraction-aware ranker optimize: graded relevance, trust-weighted nDCG, or citation-support harm?",
      "How should expressions of concern and partial retractions be represented as intermediate states?",
      "What is the false-positive cost of filtering a paper that is wrongly flagged as retracted?",
      "Do retraction-aware rankings change researcher behavior, or only the displayed order?",
      "How should second-generation (indirect) citation contamination be weighted at rank time?"
    ],
    "source_status": [
      {"source_id": "li2025", "status": "published", "checked_on": "2026-12-04"},
      {"source_id": "ha2026", "status": "published", "checked_on": "2026-12-04"},
      {"source_id": "hsiao2021", "status": "published", "checked_on": "2026-12-04"},
      {"source_id": "vdv2016", "status": "published", "checked_on": "2026-12-04"},
      {"source_id": "joseph2026", "status": "preprint", "checked_on": "2026-12-04", "note": "OSF preprint; not peer-reviewed."},
      {"source_id": "chauhan2026", "status": "preprint", "checked_on": "2026-12-04", "note": "arXiv preprint; not peer-reviewed."},
      {"source_id": "harm2025", "status": "preprint", "checked_on": "2026-12-04", "note": "arXiv preprint."},
      {"source_id": "thelwall2025", "status": "published", "checked_on": "2026-12-04"},
      {"source_id": "barilan2017", "status": "published", "checked_on": "2026-12-04"},
      {"source_id": "fu2020", "status": "published", "checked_on": "2026-12-04"},
      {"source_id": "zheng2024", "status": "published", "checked_on": "2026-12-04"},
      {"source_id": "scite2021", "status": "published", "checked_on": "2026-12-04"}
    ]
  },
  "handback": {
    "decision": "Treat retrieval filtering, trust-weighted ranking, and retraction-aware evaluation as separate decisions; the literature supports all three layers but does not compare them head-to-head.",
    "can_support": "Li et al. 2025 supplies the closest architecture and NDCG/classifier numbers; Hsiao & Schneider 2021 and Joseph 2026 establish unsupported post-retraction citation; Ha et al. 2026 shows status availability alone does not change LLM recommendations; Chauhan & Kargi 2026 supplies a metric alternative.",
    "cannot_support": "It cannot justify a specific ranking policy, a specific retraction weight, or a claim that any design improves user behavior. No public benchmark or policy comparison was found; that absence is partial and bounded by the recorded searches, with Semantic Scholar blocked and OpenAlex budget exhausted."
  }
}
```
