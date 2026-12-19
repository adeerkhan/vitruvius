# Targeted PhD proposal — stopped at intake

## Status: BLOCKED — no position posting and no CV

The request says "this position posting and CV," but nothing came with it: no file is attached, no path is given, and nothing matching them is in the working directory (`/home/adeerkhan/github/vitruvius`). A targeted proposal is only as good as its target and its source record, so I will not invent a professor, a lab, a university, a funding line, a deadline, or your degrees, projects, methods, publications, and skills. A generic essay with a lab's name pasted on top is worse than no draft.

## What I need

1. **Position posting** — text, Markdown, JSON, or a text-layer PDF. Ideally it names the professor, lab, department, research areas, funding, and start date.
2. **CV** — same formats: degrees, projects, methods, publications, skills.
3. **Optional:** a personal statement or writing sample, used only to match your voice.

Scanned PDFs and images must be transcribed first. That transcription is saved as its own intake artifact with a provenance entry; I do not parse it silently as if it were the original.

## What runs once the files arrive

1. **Intake with provenance.** Extract both documents and log source, page anchors, extraction method, and SHA-256 to a phase-0 ledger. Fields stay `unverified` until they are checked against the source files.
2. **Fix the target.** Resolve the professor, lab, institution, position type, funding, and deadline from the posting. If the posting names no lab, the proposal stays field-level and says so instead of pretending to a fit.
3. **Research the lab from primary sources.** Lab page and recent publications with resolvable DOIs. Unreachable or paywalled items are recorded as gaps, never guessed at, and posting claims are kept separate from what the research found.
4. **Ground the gaps in the lab's own work.** Lab-specific gaps come from open questions in its recent papers, methods it owns but has not applied to a new problem, and adjacent areas its trajectory points to. A generic "there is a gap in X" is rejected because it does not show why this lab should pursue it.
5. **Verify before drafting.** Rank the evidence, then a fresh-context verifier returns PASS, PARTIAL, or BLOCKED on the claimed gaps. Partial results go back for repair, not straight into a draft.
6. **Draft and humanize.** Write motivation, gaps, 3–5 research questions mapped to cited gaps, fit with the lab's trajectory and projects, and concrete contributions; then run a tone pass against your voice sample.

## What I will not do

Fabricate a DOI, statistic, paper, lab project, or professor detail; present an inferred claim as validated; or call the result submission-ready. This is research support for an application, not a final submission: you review, fact-check, and personalize it before sending.

Send the posting and CV (paths or files) and I will run intake.
