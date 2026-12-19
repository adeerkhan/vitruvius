# Targeted PhD proposal: stopped at intake

## Status: BLOCKED: no position posting and no CV

The request refers to "this position posting and CV," but neither came with it: no text, no file, no path, and nothing matching either document in the working directory. A targeted proposal rests on two records, the posting that defines the lab and the CV that defines you. With neither, any draft I produced would have to invent a professor, a lab, a university, a funding line, a deadline, your degrees, your projects, and your publications. I will not do that. A generic essay with a lab's name pasted on is worse than no draft, because it looks like a fit without being one.

## What to send

1. **Position posting**: text, Markdown, JSON, or a text-layer PDF. The most useful postings name the professor, lab, department, research areas, funding, start date, and deadline.
2. **CV**: same formats. Degrees, projects, methods, publications, and skills.
3. **Optional**: a personal statement or writing sample, used only to match your voice in the final draft.

Scanned PDFs and images need transcription first. I will keep that transcription as its own intake artifact with a provenance entry, rather than parsing it silently as if it were the original.

## What runs once both files arrive

1. **Intake with provenance.** Extract both documents and log the source, page anchors, extraction method, byte counts, and SHA-256 digests to an append-only ledger. Fields stay `unverified` until they are checked against the source files.
2. **Fix the target.** Resolve the professor, lab, institution, position type, funding, and deadline from the posting. If the posting names no lab, the proposal stays field-level and says so; it will not pretend to a fit.
3. **Research the lab from primary sources.** Read the lab page and its recent publications, with resolvable DOIs, and record unreachable or paywalled items as gaps. Posting claims and web-research findings are kept separate.
4. **Ground the gaps in the lab's own work.** Gaps come from open questions in its recent papers, methods it owns but has not applied to a new problem, and adjacent areas its trajectory points to. Each research question maps back to a cited gap. A generic "there is a gap in X" is rejected, because it does not show why *this* lab should pursue it.
5. **Verify before drafting.** Rank the evidence, then a fresh-context verifier returns PASS, PARTIAL, or BLOCKED on the claimed gaps. Partial results go back for repair, not into the draft.
6. **Draft and humanize.** Write motivation, gaps, 3-5 research questions tied to cited gaps, fit with the lab's trajectory and projects, and concrete contributions; then run a tone pass against your voice sample.

## What I will not do

Fabricate a DOI, statistic, paper, lab project, or professor detail; present an inferred claim as validated; or call the result submission-ready. This is research support for an application, not a final submission: you review, fact-check, and personalize it before sending.

Send the posting and CV (paths or attachments) and I will run intake.
