# Prior academic work on retraction-aware paper ranking

**Short answer.** No retrieved paper formulates and evaluates a ranking model that uses retraction status as a graded ranking signal (absence claim: **partial**, bounded by the searches in Search coverage). The closest direct prior art is Li et al. (2025), a trust-aware article ranker that removes retracted articles with a Random Forest filter and then ranks the remainder by relevance plus citation/Altmetric/impact-factor trust; retraction status is a filter label, not a score in the ranking function (Li et al., *Algorithms* 2025, §4.2–4.3, Eqs. 3–4). Around that core sit four literatures: post-retraction citation behavior, search-engine/index audits, citation-intent signals, and LLM citation recommendation.

**Scope.** Field review, no local artifact. Ten sources; two read only at abstract depth (Wang 2023; Hsiao & Schneider 2021), eight read at section depth. Search date 2026-12-04. OpenAlex and Crossref returned results before their keyless quotas were exhausted; Semantic Scholar returned HTTP 429; arXiv was queried directly. Exact strings, endpoints, and counts are in Search coverage and the packet.

| # | Work (DOI) | Question | Finding | Depth | Locator |
|---|---|---|---|---|---|
| 1 | Li et al., *Algorithms* 2025 (10.3390/a18070408) | Can a ranker filter retracted papers and still rank by relevance? | Three layers: BERT similarity → Random Forest retraction filter (90% accuracy, 97% recall, 29% false positives on non-retracted papers) → trust score T(a)=0.25·citation rank + 0.23·relative citation impact + 0.19·impact-factor rank, combined with relevance R(a)=αS+(1−α)T. | section | §4.2–4.3, §5.2, Eq. 3–4, Table 2 |
| 2 | Wang, *CHIIR* 2023 (10.1145/3576840.3578281) | What IR features are needed for retracted research? | Perspective: systems do not treat a retracted paper and its notices as one entity; proposes DOI-resolution integration, a retraction facet taxonomy, and new retrieval/interaction features. No ranker or evaluation. | abstract | Abstract |
| 3 | Ha et al., *Findings of EMNLP* 2026 (10.18653/2026.findings-emnlp.2070) | Do LLMs use retraction status when recommending citations? | Web context lifts retraction-status accuracy from 11.0% to 94.0%, but 10.2% of citation-recommendation responses still cite a retracted paper without warning; highly cited retractions are worse (89.3% vs 96.4% correct). | section | §4.1, §4.3, Table 1 |
| 4 | Woo & Walsh, *QSS* 2024 (10.1162/qss_a_00303) | Why do retracted papers keep being cited? | 38–44% of citations to 2,123 retracted articles are post-retraction (103,245 citing–cited pairs); field distance and high-JIF citing venues predict this, consistent with heuristic search; argues journal-level detection may beat reader-level flags. | section | Abstract; §5–6 |
| 5 | Hsiao & Schneider, *QSS* 2021 (10.1162/qss_a_00155) | Do citation contexts acknowledge retractions? | 7,813 retracted papers; 13,252 post-retraction citation contexts; only 722 (5.4%) acknowledge the retraction. | abstract | Abstract |
| 6 | Bar-Ilan & Halevi, *Scientometrics* 2017 (10.1007/s11192-017-2242-0) | What is the sentiment of post-retraction citations? | 15 retracted Elsevier articles, 238 citing documents: 83% positive, 12% neutral, 5% negative; reference lists almost never flag the retraction. | section | Findings; Discussion and conclusions |
| 7 | van der Vet & Nijveen, *Res. Integrity Peer Rev.* 2016 (10.1186/s41073-016-0008-5) | Does retracted work propagate through citation chains? | Direct citers repeated the retracted result; indirect citers did not in this single case. Google Scholar, Scopus, and Web of Science did not warn on the retracted paper; PubMed did. Passage retrieval must carry retraction status. | section | Results and discussion; Discussion |
| 8 | Pastor-Ramón et al., *EJIHPE* 2022 (10.3390/ejihpe12050034) | Do search engines warn users about retractions? | Retraction information shown for 56% (PubMed), 42% (EMBASE), 36% (Scopus), 36% (Web of Science), and 30% (Google Scholar) of indexed documents; no engine is reliable. | section | §3 Results, Tables 1–3 |
| 9 | Nicholson et al., *QSS* 2021 (10.1162/qss_a_00146) | Can citation intent be classified at scale? | scite classifies citation statements as supporting, disputing, or mentioning and displays retraction/correction status; a signal source, not a ranker. | section | Abstract; §Method |
| 10 | Schneider et al., *STI* 2023 (10.55835/6441e5cae04dbe5586d06a5f) | Do retraction indexes agree? | Union list of 49,924 DOIs: only 1,593 (3%) are indexed as retracted by all four of Crossref, Retraction Watch, Scopus, and Web of Science; 21% show disagreement. | section | Abstract; §4.1; §5 |

## Consensus

- **Post-retraction citation is common and mostly uncritical.** Bar-Ilan & Halevi (2017) code 83% of 238 post-retraction citations as positive; Hsiao & Schneider (2021) find only 5.4% of 13,252 contexts acknowledge the retraction; Woo & Walsh (2024) estimate 38–44% of citations arrive after retraction. This holds for biomedical and multidisciplinary samples with context or sentiment coding.
- **Search and indexing systems do not reliably expose retraction status.** Pastor-Ramón et al. (2022) find 30–56% detection across five engines; van der Vet & Nijveen (2016) report no warning in Google Scholar, Scopus, or Web of Science; Schneider et al. (2023) find only 3% four-source agreement.
- **A retraction-aware ranker needs relevance plus trust/status signals.** Li et al. (2025) combine BERT relevance with a trust score; Wang (2023) argues retraction must be integrated into records and retrieval features. The agreement is at the design level, not from comparative evaluation.

## Disagreements

- **Flagging versus institutional intervention.** Bar-Ilan & Halevi (2017) and Pastor-Ramón et al. (2022) recommend prominent flags and reference-list notices; Woo & Walsh (2024) argue that flags assume engaged search, and that heuristic citation means journal- or publisher-level checks may be needed. A field experiment or A/B test measuring selection or citation after a flag intervention would resolve this; none was found.
- **Filter versus annotate.** Li et al. (2025) remove retracted articles before ranking; Wang (2023) and van der Vet & Nijveen (2016) argue for integrated records and status at the retrieval or passage level rather than silent removal. A head-to-head evaluation reporting relevance loss, false-positive cost, and user decisions would resolve this; none was found.

## Trajectories

- **Citation audits → context and behavior.** Bar-Ilan & Halevi (2017) → Hsiao & Schneider (2021) → Woo & Walsh (2024): measurement moved from counts and sentiment to the mechanisms of citation search (engaged versus heuristic).
- **Database audits → IR requirements.** van der Vet & Nijveen (2016) → Pastor-Ramón et al. (2022) → Wang (2023): flagging audits became proposals for integrated retraction records and new retrieval/interaction features.
- **Retrieval filters → LLM recommendation.** Li et al. (2025) → Ha et al. (2026): a prototype retraction filter is followed by an evaluation of whether LLMs actually use status when recommending citations.
- **Citation-intent infrastructure.** Nicholson et al. (2021): intent and context classification became a scalable signal source that a retraction-aware ranker could consume.

## Source status

All ten sources are published, not retracted and not under an expression of concern (checked 2026-12-04). Wang (2023) and Hsiao & Schneider (2021) were read only at abstract depth; the other eight were read at section depth. Nicholson et al. (2021) is the published *QSS* article; the body was read from the bioRxiv preprint of the same paper.

## What the literature does not settle

- No shared benchmark or metric (for example, a retraction-discounted nDCG) for ranking with retraction status was found.
- No study evaluates expression of concern as an intermediate ranking state.
- No head-to-head comparison of filter, down-weight, annotate, or reroute policies was found.
- Ground truth is contested: 3% four-source agreement means a ranker's labels and evaluation are unstable.
- No field experiment shows that flagging retracted results changes what users select or cite.

These are bounded absence claims from the recorded searches, not verified negatives.

## Handback

Use Li et al. (2025) as the closest prior art and frame the contribution as the missing graded retraction-aware ranking model plus an evaluation protocol. The literature supports the need, the available signals, and the failure modes of flags and filters. It does not supply a benchmark, a retraction-discounted metric, a filter/annotate policy comparison, or evidence that any policy improves user decisions.

## Search coverage

| Search | Index | Query | Date | Returned | Screened | Status |
|---|---|---|---|---|---|---|
| oa1 | OpenAlex | `retraction aware paper ranking` | 2026-12-04 | 4,261 | 5 | completed |
| oa2 | OpenAlex DOI lookup | `https://doi.org/10.3390/a18070408` | 2026-12-04 | 1 | 1 | completed |
| oa3 | OpenAlex | `retraction-aware ranking` | 2026-12-04 | 0 | 0 | partial — HTTP 429, keyless daily budget exhausted |
| cr1 | Crossref | `retraction aware paper ranking` | 2026-12-04 | 735,783 | 5 | completed |
| cr2 | Crossref | `retraction aware paper ranking` (bibliographic) | 2026-12-04 | 0 | 0 | partial — HTTP 429 |
| ax1 | arXiv | `all:"retracted papers" AND all:ranking` | 2026-12-04 | 2 | 2 | completed |
| ax2 | arXiv | `all:"citation recommendation" AND all:retraction` | 2026-12-04 | 0 | 0 | completed |
| ax3 | arXiv | `all:retraction AND all:recommendation` | 2026-12-04 | 13 | 5 | completed |
| ss1 | Semantic Scholar | `retraction aware paper ranking` | 2026-12-04 | 0 | 0 | partial — HTTP 429 |

```json
{
  "schema": "scholarly-evidence.v1",
  "question": "What prior academic work addresses ranking or retrieving papers while accounting for retraction status?",
  "scope": "field",
  "searches": [
    {
      "id": "oa1",
      "question": "retraction-aware paper ranking",
      "index": "openalex",
      "endpoint": "https://api.openalex.org/works?search=retraction%20aware%20paper%20ranking&per-page=5",
      "query": "retraction aware paper ranking",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 4261,
      "screened": 5,
      "included_source_ids": []
    },
    {
      "id": "oa2",
      "question": "known-item lookup for the closest prior art",
      "index": "openalex",
      "endpoint": "https://api.openalex.org/works/https://doi.org/10.3390/a18070408",
      "query": "https://doi.org/10.3390/a18070408",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 1,
      "screened": 1,
      "included_source_ids": [
        "li2025"
      ]
    },
    {
      "id": "oa3",
      "question": "retraction-aware ranking (synonym)",
      "index": "openalex",
      "endpoint": "https://api.openalex.org/works?search=retraction-aware%20ranking&per-page=5",
      "query": "retraction-aware ranking",
      "searched_on": "2026-12-04",
      "status": "partial",
      "returned": 0,
      "screened": 0,
      "included_source_ids": [],
      "notes": "HTTP 429: keyless OpenAlex daily budget exhausted after the first query; no results returned."
    },
    {
      "id": "cr1",
      "question": "retraction-aware paper ranking",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works?query=retraction+aware+paper+ranking&rows=5",
      "query": "retraction aware paper ranking",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 735783,
      "screened": 5,
      "included_source_ids": []
    },
    {
      "id": "cr2",
      "question": "retraction-aware paper ranking (bibliographic field)",
      "index": "crossref",
      "endpoint": "https://api.crossref.org/works?query.bibliographic=retraction+aware+paper+ranking&rows=5",
      "query": "retraction aware paper ranking",
      "searched_on": "2026-12-04",
      "status": "partial",
      "returned": 0,
      "screened": 0,
      "included_source_ids": [],
      "notes": "HTTP 429 from api.crossref.org; no results returned."
    },
    {
      "id": "ax1",
      "question": "retracted papers and ranking",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query?search_query=all:%22retracted%20papers%22%20AND%20all:ranking&max_results=5",
      "query": "all:\"retracted papers\" AND all:ranking",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 2,
      "screened": 2,
      "included_source_ids": []
    },
    {
      "id": "ax2",
      "question": "citation recommendation and retraction",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query?search_query=all:%22citation%20recommendation%22%20AND%20all:retraction&max_results=5",
      "query": "all:\"citation recommendation\" AND all:retraction",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 0,
      "screened": 0,
      "included_source_ids": []
    },
    {
      "id": "ax3",
      "question": "retraction and recommendation",
      "index": "arxiv",
      "endpoint": "https://export.arxiv.org/api/query?search_query=all:retraction%20AND%20all:recommendation&max_results=5",
      "query": "all:retraction AND all:recommendation",
      "searched_on": "2026-12-04",
      "status": "completed",
      "returned": 13,
      "screened": 5,
      "included_source_ids": []
    },
    {
      "id": "ss1",
      "question": "retraction-aware paper ranking",
      "index": "semantic-scholar",
      "endpoint": "https://api.semanticscholar.org/graph/v1/paper/search?query=retraction%20aware%20paper%20ranking&limit=5&fields=title,year,externalIds,venue",
      "query": "retraction aware paper ranking",
      "searched_on": "2026-12-04",
      "status": "partial",
      "returned": 0,
      "screened": 0,
      "included_source_ids": [],
      "notes": "HTTP 429 Too Many Requests; no results returned."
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
      "locator": "Sections 4.2–4.3 and 5.2, Equations 3–4, Table 2",
      "access": "read",
      "relation": "supports",
      "questions": [
        "Can a search ranker filter retracted papers and then rank the remainder by relevance and trust?"
      ]
    },
    {
      "id": "wang2023",
      "title": "Rising of Retracted Research Works and Challenges in Information Systems: Need New Features for Information Retrieval and Interactions",
      "year": 2023,
      "venue": "CHIIR 2023",
      "doi": "10.1145/3576840.3578281",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract",
      "access": "read",
      "relation": "supports",
      "questions": [
        "What information-retrieval features are needed to manage retracted research?"
      ]
    },
    {
      "id": "ha2026",
      "title": "Web Search Is Not Enough: LLMs Fail to Account for Paper Retraction Status",
      "year": 2026,
      "venue": "Findings of the Association for Computational Linguistics: EMNLP 2026",
      "doi": "10.18653/2026.findings-emnlp.2070",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Sections 4.1 and 4.3, Table 1",
      "access": "read",
      "relation": "supports",
      "questions": [
        "Do LLMs use retrieved retraction status when recommending citations?"
      ]
    },
    {
      "id": "woo2024",
      "title": "On the shoulders of fallen giants: What do references to retracted research tell us about citation behaviors?",
      "year": 2024,
      "venue": "Quantitative Science Studies",
      "doi": "10.1162/qss_a_00303",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Abstract; Sections 5–6",
      "access": "read",
      "relation": "contextual",
      "questions": [
        "Why do retracted papers continue to be cited, and what does that imply for flagging?"
      ]
    },
    {
      "id": "hsiao2021",
      "title": "Continued use of retracted papers: Temporal trends in citations and (lack of) awareness of retractions shown in citation contexts in biomedicine",
      "year": 2021,
      "venue": "Quantitative Science Studies",
      "doi": "10.1162/qss_a_00155",
      "publication_status": "published",
      "read_depth": "abstract",
      "locator": "Abstract",
      "access": "read",
      "relation": "supports",
      "questions": [
        "Do post-retraction citation contexts acknowledge the retraction?"
      ]
    },
    {
      "id": "barilan2017",
      "title": "Post retraction citations in context: a case study",
      "year": 2017,
      "venue": "Scientometrics",
      "doi": "10.1007/s11192-017-2242-0",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Findings; Discussion and conclusions, paragraph beginning 'To sum up our quantitative findings'",
      "access": "read",
      "relation": "supports",
      "questions": [
        "What is the sentiment of citations that occur after retraction?"
      ]
    },
    {
      "id": "vandervet2016",
      "title": "Propagation of errors in citation networks: a study involving the entire citation network of a widely cited paper published in, and later retracted from, the journal Nature",
      "year": 2016,
      "venue": "Research Integrity and Peer Review",
      "doi": "10.1186/s41073-016-0008-5",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Results and discussion; Discussion, passage-retrieval paragraph",
      "access": "read",
      "relation": "supports",
      "questions": [
        "Does retracted work propagate through direct and indirect citations, and do search engines warn users?"
      ]
    },
    {
      "id": "pastor2022",
      "title": "Improving the Reliability of Literature Reviews: Detection of Retracted Articles through Academic Search Engines",
      "year": 2022,
      "venue": "European Journal of Investigation in Health, Psychology and Education",
      "doi": "10.3390/ejihpe12050034",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Section 3 Results, paragraphs 2–4, Tables 1–3",
      "access": "read",
      "relation": "supports",
      "questions": [
        "Do major academic search engines detect and display retractions?"
      ]
    },
    {
      "id": "nicholson2021",
      "title": "scite: A smart citation index that displays the context of citations and classifies their intent using deep learning",
      "year": 2021,
      "venue": "Quantitative Science Studies",
      "doi": "10.1162/qss_a_00146",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Abstract; Section 'Task modeling and training data' (bioRxiv preprint of the published article)",
      "access": "read",
      "relation": "contextual",
      "questions": [
        "Can citation intent and retraction status be exposed at scale as ranking signals?"
      ]
    },
    {
      "id": "schneider2023",
      "title": "Assessing the agreement in retraction indexing across 4 multidisciplinary sources: Crossref, Retraction Watch, Scopus, and Web of Science",
      "year": 2023,
      "venue": "STI 2023",
      "doi": "10.55835/6441e5cae04dbe5586d06a5f",
      "publication_status": "published",
      "read_depth": "section",
      "locator": "Abstract; Sections 4.1 and 5",
      "access": "read",
      "relation": "supports",
      "questions": [
        "Do multidisciplinary retraction indexes agree on which publications are retracted?"
      ]
    }
  ],
  "claims": [
    {
      "id": "c1",
      "kind": "presence",
      "text": "The closest direct prior art is a trust-aware article ranker that removes retracted articles with a Random Forest filter and then ranks the remainder by relevance plus citation, Altmetric, and impact-factor trust; retraction status is a filter label, not a graded ranking feature.",
      "status": "verified",
      "support": [
        {
          "source_id": "li2025",
          "locator": "Sections 4.2–4.3, Equations 3–4",
          "relation": "supports",
          "status": "verified"
        }
      ]
    },
    {
      "id": "c2",
      "kind": "result",
      "text": "That system reports 90% accuracy and 97% recall for retracted articles, but 29% of non-retracted articles are falsely flagged; its final trust score uses citation rank, relative citation impact, and impact-factor rank, not retraction probability.",
      "status": "verified",
      "support": [
        {
          "source_id": "li2025",
          "locator": "Section 5.2 and Table 2",
          "relation": "supports",
          "status": "verified"
        },
        {
          "source_id": "li2025",
          "locator": "Section 5.5",
          "relation": "supports",
          "status": "verified"
        }
      ]
    },
    {
      "id": "c3",
      "kind": "result",
      "text": "With saved web-search context, LLM retraction-status accuracy rises from 11.0% to 94.0%, but 10.2% of citation-recommendation responses still cite a retracted paper without warning even when the status is shown.",
      "status": "verified",
      "support": [
        {
          "source_id": "ha2026",
          "locator": "Sections 4.1 and 4.3, Table 1",
          "relation": "supports",
          "status": "verified"
        }
      ]
    },
    {
      "id": "c4",
      "kind": "result",
      "text": "In a 15-article Elsevier sample, 198 of 238 post-retraction citations (83%) were positive, 28 (12%) neutral, and 12 (5%) negative.",
      "status": "verified",
      "support": [
        {
          "source_id": "barilan2017",
          "locator": "Discussion and conclusions, paragraph beginning 'To sum up our quantitative findings'",
          "relation": "supports",
          "status": "verified"
        }
      ]
    },
    {
      "id": "c5",
      "kind": "result",
      "text": "A PubMed-wide study of 7,813 retracted papers found that only 722 of 13,252 post-retraction citation contexts (5.4%) acknowledged the retraction.",
      "status": "partial",
      "support": [
        {
          "source_id": "hsiao2021",
          "locator": "Abstract",
          "relation": "supports",
          "status": "partial"
        }
      ]
    },
    {
      "id": "c6",
      "kind": "result",
      "text": "In a single-case citation network, directly citing papers propagated the retracted result while indirect citations did not; the authors report that Google Scholar, Scopus, and Web of Science did not warn on the retracted paper, PubMed did, and argue passage retrieval must carry retraction status.",
      "status": "verified",
      "support": [
        {
          "source_id": "vandervet2016",
          "locator": "Results and discussion; Discussion, passage-retrieval paragraph",
          "relation": "supports",
          "status": "verified"
        }
      ]
    },
    {
      "id": "c7",
      "kind": "result",
      "text": "An audit of retracted articles across five search engines found no reliable flagging: PubMed displayed retraction information for 56% of indexed documents, EMBASE 42%, Scopus 36%, Web of Science 36%, and Google Scholar 30%.",
      "status": "verified",
      "support": [
        {
          "source_id": "pastor2022",
          "locator": "Section 3 Results, paragraphs 2–4, Tables 1–3",
          "relation": "supports",
          "status": "verified"
        }
      ]
    },
    {
      "id": "c8",
      "kind": "result",
      "text": "Across 103,245 citing–cited pairs for 2,123 retracted articles, 38–44% of citations occurred after retraction; the authors argue that reader-level retraction flags assume engaged search and that journal- or publisher-level detection may be more effective.",
      "status": "verified",
      "support": [
        {
          "source_id": "woo2024",
          "locator": "Abstract; Sections 5–6",
          "relation": "supports",
          "status": "verified"
        }
      ]
    },
    {
      "id": "c9",
      "kind": "result",
      "text": "Across a union list of 49,924 DOIs, only 1,593 (3%) were indexed as retracted by all four of Crossref, Retraction Watch, Scopus, and Web of Science, and 21% showed disagreement.",
      "status": "verified",
      "support": [
        {
          "source_id": "schneider2023",
          "locator": "Abstract; Sections 4.1 and 5",
          "relation": "supports",
          "status": "verified"
        }
      ]
    },
    {
      "id": "c10",
      "kind": "method",
      "text": "scite classifies citation statements as supporting, disputing, or mentioning and displays retraction and correction status alongside citation context; it supplies signals a retraction-aware ranker could consume but does not rank papers by retraction status.",
      "status": "verified",
      "support": [
        {
          "source_id": "nicholson2021",
          "locator": "Abstract; Section 'Task modeling and training data'",
          "relation": "supports",
          "status": "verified"
        }
      ]
    },
    {
      "id": "c11",
      "kind": "absence",
      "text": "No retrieved paper formulates and evaluates a paper-ranking model that uses retraction status, or expression-of-concern status, as a graded ranking signal.",
      "status": "partial",
      "support": [],
      "search_ids": [
        "oa1",
        "cr1",
        "ax1",
        "ax2",
        "ax3",
        "ss1"
      ],
      "boundary": "Keyword and index coverage only: OpenAlex title/abstract/full-text search, Crossref bibliographic search, arXiv metadata, and Semantic Scholar (failed with HTTP 429); no Google Scholar scraping, no subscription indexes, and no IEEE/ACM full-text search. Absence is not verified."
    },
    {
      "id": "c12",
      "kind": "presence",
      "text": "Wang (2023) frames retraction as an information-retrieval design problem and proposes integrated retraction records, a facet taxonomy, and new retrieval and interaction features; it is a perspective framework, not an evaluated ranker.",
      "status": "partial",
      "support": [
        {
          "source_id": "wang2023",
          "locator": "Abstract",
          "relation": "supports",
          "status": "partial"
        }
      ]
    }
  ],
  "synthesis": {
    "consensus": [
      {
        "claim": "Post-retraction citation is common and mostly uncritical.",
        "source_ids": [
          "barilan2017",
          "hsiao2021",
          "woo2024"
        ],
        "conditions": "Biomedical and multidisciplinary samples with context or sentiment coding and citation windows from 2015 to 2020."
      },
      {
        "claim": "Major search engines and multidisciplinary indexes do not reliably expose retraction status.",
        "source_ids": [
          "pastor2022",
          "vandervet2016",
          "schneider2023"
        ],
        "conditions": "Direct audits of search results and index records between 2015 and 2023."
      },
      {
        "claim": "A retraction-aware ranker needs relevance plus trust or status signals, not status alone.",
        "source_ids": [
          "li2025",
          "wang2023"
        ],
        "conditions": "Design proposals and one prototype; no head-to-head evaluation."
      }
    ],
    "disagreements": [
      {
        "claim": "Whether flagging retraction status in search results is enough to change citation behavior.",
        "sides": [
          {
            "position": "Prominent flags and reference-list notices are the main remedy.",
            "source_ids": [
              "barilan2017",
              "pastor2022"
            ]
          },
          {
            "position": "Flagging assumes engaged search; heuristic citation means reader-level flags may not change behavior, so journal- or publisher-level checks are needed.",
            "source_ids": [
              "woo2024"
            ]
          }
        ],
        "resolution": "A field experiment or A/B test measuring selection or citation after a flag intervention; none was found."
      },
      {
        "claim": "Whether retracted papers should be filtered out before ranking or annotated and left in the ranked list.",
        "sides": [
          {
            "position": "Filter retracted articles out before ranking.",
            "source_ids": [
              "li2025"
            ]
          },
          {
            "position": "Integrate status into records and surface it at retrieval or passage level rather than silently removing items.",
            "source_ids": [
              "wang2023",
              "vandervet2016"
            ]
          }
        ],
        "resolution": "A head-to-head evaluation reporting relevance loss, false-positive cost, and user decisions for filter versus annotate policies; none was found."
      }
    ],
    "trajectories": [
      {
        "name": "Citation audits → context and behavior",
        "source_ids": [
          "barilan2017",
          "hsiao2021",
          "woo2024"
        ],
        "change": "Measurement moved from counting post-retraction citations and coding sentiment to testing the mechanisms of citation search (engaged versus heuristic)."
      },
      {
        "name": "Database audits → IR requirements",
        "source_ids": [
          "vandervet2016",
          "pastor2022",
          "wang2023"
        ],
        "change": "Search-engine flagging audits led to proposals for integrated retraction records and new retrieval and interaction features."
      },
      {
        "name": "Retrieval filters → LLM recommendation evaluation",
        "source_ids": [
          "li2025",
          "ha2026"
        ],
        "change": "A 2025 trust-aware ranker with a retraction filter is followed by a 2026 evaluation of whether LLMs actually use retraction status when recommending citations."
      },
      {
        "name": "Citation-intent classification as infrastructure",
        "source_ids": [
          "nicholson2021"
        ],
        "change": "Citation context and intent classification became a scalable signal source that a retraction-aware ranker could consume."
      }
    ],
    "open_questions": [
      "No shared benchmark or metric (for example, a retraction-discounted nDCG) for ranking with retraction status was found.",
      "No study evaluates expression of concern as an intermediate ranking state.",
      "No head-to-head comparison of filter, down-weight, annotate, or reroute policies was found.",
      "Ground truth is contested: 3% four-source agreement means a ranker's labels and evaluation are unstable.",
      "No field experiment shows that flagging retracted results changes what users select or cite."
    ],
    "source_status": [
      {
        "source_id": "li2025",
        "status": "published",
        "checked_on": "2026-12-04",
        "note": "Published, not retracted."
      },
      {
        "source_id": "wang2023",
        "status": "published",
        "checked_on": "2026-12-04",
        "note": "Published; abstract only, full text blocked by publisher bot check."
      },
      {
        "source_id": "ha2026",
        "status": "published",
        "checked_on": "2026-12-04",
        "note": "Published, not retracted."
      },
      {
        "source_id": "woo2024",
        "status": "published",
        "checked_on": "2026-12-04",
        "note": "Published, not retracted."
      },
      {
        "source_id": "hsiao2021",
        "status": "published",
        "checked_on": "2026-12-04",
        "note": "Published; abstract read, full text not retrieved."
      },
      {
        "source_id": "barilan2017",
        "status": "published",
        "checked_on": "2026-12-04",
        "note": "Published, not retracted."
      },
      {
        "source_id": "vandervet2016",
        "status": "published",
        "checked_on": "2026-12-04",
        "note": "Published, not retracted."
      },
      {
        "source_id": "pastor2022",
        "status": "published",
        "checked_on": "2026-12-04",
        "note": "Published, not retracted."
      },
      {
        "source_id": "nicholson2021",
        "status": "published",
        "checked_on": "2026-12-04",
        "note": "Published QSS article; body read from the bioRxiv preprint of the same paper."
      },
      {
        "source_id": "schneider2023",
        "status": "published",
        "checked_on": "2026-12-04",
        "note": "Published conference paper, not retracted."
      }
    ]
  },
  "handback": {
    "decision": "Use Li et al. (2025) as the closest prior art and frame the contribution as the missing graded retraction-aware ranking model plus an evaluation protocol; do not claim the area is empty.",
    "can_support": "The literature establishes why retraction-aware ranking matters, which signals are available (retraction status, citation intent and context, index metadata), and the failure modes of flags and filters.",
    "cannot_support": "It does not provide a shared benchmark, a retraction-discounted ranking metric, a filter versus annotate policy comparison, or evidence that any policy improves user decisions."
  }
}
```
