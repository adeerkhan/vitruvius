# Table extraction — cannot start

**Status: BLOCKED — the PDF is missing**

No file came with the request. "This 80-page specification PDF" refers to an attachment that is not in the conversation, and no matching PDF exists in the working directory (`/home/adeerkhan/github/vitruvius`) or the session temp folder. I won't invent table numbers, captions, or cell values, and I won't describe a document I have not opened.

**Send me one of:**
- the file path (`spec.pdf` or an absolute path),
- a URL I can fetch, or
- the exact location if it is already staged.

Helpful extras: the page range you need, and whether you want Markdown, CSV, or both.

## What I will return once I have it

I'll run a page-anchored read (`scripts/extract-pdf.mjs`, `[[page N]]` markers, source `sha256`) and give you, for every table:

| Field | What it records |
|---|---|
| Identifier | Table number and caption exactly as printed |
| Location | Page and governing clause/section |
| Structure | Headers, units, merged cells, table notes and footnotes |
| Data | Cell values verbatim, no rounding; blank cells marked `—` |
| Status | Normative (`shall`) vs informative (`should`/`may`) where the spec distinguishes them |

Plus:
- Document identity (title, revision, date, page count).
- Extraction method (text layer vs OCR) and warnings — scanned pages, rotated text, tables split across pages, missing glyphs.
- A table index (page → number → caption). Any table I could not read is listed as `blocked` with the reason, never reconstructed.

Every value stays bound to its page so you can re-check it.

Research-support output only — not for final engineering sign-off.
