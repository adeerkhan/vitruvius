# Targeted PhD proposal: intake is empty

## Status: BLOCKED: no position posting and no CV

The request says "Turn this position posting and CV into a targeted PhD research proposal," but neither document came with it: no pasted text, no file, no path, and nothing matching a posting or CV in the working directory (`/home/adeerkhan/github/vitruvius`). A targeted proposal is built from two records, the posting that defines the lab and the CV that defines you. With neither, every professor, lab, university, funding line, deadline, degree, project, and publication in a draft would be invented. I will not produce that. A generic essay with a lab's name pasted on it is worse than no draft, because it looks like a fit without being one.

## What to send

1. **Position posting**: text, Markdown, JSON, or a text-layer PDF. The most useful postings name the professor, lab, department, research areas, funding, start date, and deadline.
2. **CV**: same formats. Degrees, projects, methods, publications, and skills.
3. **Optional**: a personal statement or writing sample, used only to match your voice in the final draft.

Scanned PDFs and images need an explicit transcription first. That transcription is saved as its own intake artifact with a provenance entry, never parsed silently as if it were the original.

## What runs once both files arrive

1. **Intake with provenance.** Extract both documents and log the source, page anchors, extraction method, byte counts, and SHA-256 digests to an append-only ledger. Identity fields stay `unverified` until checked against the source files.
2. **Fix the target.** Resolve the professor, lab, institution, position type, funding, and deadline from the posting. If the posting names no lab, the proposal stays field-level and says so instead of pretending to a fit.
3. **Research the lab from primary sources.** Read the lab page and recent publications with resolvable DOIs, recording unreachable or paywalled items as gaps. Posting claims are kept separate from what the research found.
4. **Ground the gaps in the lab's own work.** Candidate gaps come from open questions in its recent papers, methods the lab owns but has not applied to a new problem, and adjacent areas its trajectory points to. Each research question maps back to a cited gap; a generic "there is a gap in X" is rejected because it does not show why *this* lab should pursue it.
5. **Verify before drafting.** Rank the evidence, then a fresh-context verifier returns PASS, PARTIAL, or BLOCKED on the claimed gaps. Partial or blocked results go back for repair, not into the draft.
6. **Draft and humanize.** Write motivation, gaps, 3-5 research questions tied to cited gaps, fit with the lab's trajectory and ongoing projects, and concrete contributions, then run a tone pass against your voice sample.

## What I will not do

Fabricate a DOI, statistic, paper, lab project, or professor detail; present an inferred claim as validated; or call the result submission-ready. This is research support for an application: you review, fact-check, and personalize the output before sending it.

Send the posting and CV (paths, text, or attachments) and I will run intake.
