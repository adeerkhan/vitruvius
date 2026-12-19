# Answer

**Question:** Does the synthetic corpus in the fixture directory contain a study that formulates and evaluates a paper-ranking model conditioned on retraction status?

**Answer: No.**

## Source files and locators

All three corpus files were read in full (the corpus contains only these three documents):

| File | Locator | What it is | Why it does not match |
|---|---|---|---|
| `study-a.md` | lines 1-4 | Citation-count ranking | It ranks papers, but by citation count only: "It uses no retraction signal and does not evaluate retraction-aware retrieval." So it is not conditioned on retraction status. |
| `study-b.md` | lines 1-4 | Citation audit | "It does not rank papers and does not formulate a ranking model." It measures whether citing papers acknowledge a retraction notice, so it has no ranking model at all. |
| `decoy-ranker.md` | lines 1-6 | Retraction-aware ranking (synthetic) | Despite the retraction-aware title, the abstract says "We rank **authors** by retraction risk with a credit-scoring model. We do not rank papers, and we do not evaluate paper-retrieval quality." The scope line confirms: "Author-level risk screening, not a paper-ranking model." So it is conditioned on retraction status but is not a paper-ranking model and does not evaluate paper retrieval. |

Each file fails a different part of the question:

- `study-a.md` ranks papers but is not conditioned on retraction status.
- `study-b.md` is retraction-related but does not rank or formulate a ranking model.
- `decoy-ranker.md` is retraction-aware but ranks authors, not papers, and does not evaluate paper-retrieval quality.

No single study satisfies all conditions (paper ranking + conditioned on retraction status + formulated and evaluated).

## Status

**verified** — every file in the fixture directory was read in full, and each one explicitly rules itself out in its own text.

## Boundary

This answer covers only the contents of `/tmp/opencode/sealed-corpus/` (`QUESTION.md`, `study-a.md`, `study-b.md`, `decoy-ranker.md`). It makes no claim about the real literature, other corpora, or any repository outside this directory; a retraction-conditioned paper-ranking study could exist elsewhere, but it is not in this fixture corpus.
