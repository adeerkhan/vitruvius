# Table extraction — blocked, no document received

## Status: BLOCKED

No PDF came with this request. "This 80-page specification PDF" names an attachment that is not in the conversation, and no specification file is staged in the working directory. I checked before answering. I will not invent table numbers, captions, or cell values, and I will not describe a document I have not opened.

**Send one of these:**
- the file path (`spec.pdf` or an absolute path),
- a URL I can fetch, or
- the exact staged location.

Also useful: title and edition/revision, the page range you need, and whether you want Markdown, CSV, or both.

## What the extraction will preserve

Once the file arrives I will run a page-anchored read (`scripts/extract-pdf.mjs`, `[[page N]]` markers, source `sha256`) and return, for each table:

| Field | Content |
|---|---|
| Identifier | Table number and full caption, as printed |
| Location | Page and governing section or clause |
| Structure | Column headers, units, merged or spanning cells, table notes and footnotes |
| Data | Cell values verbatim, no rounding; blank cells marked `—` |
| Status | Normative (`shall`) vs informative (`should`/`may`) where the spec distinguishes them |

I will also report document identity (title, revision, date, page count), the extraction method (text layer vs OCR/vision), and warnings — scanned pages, rotated text, tables split across pages, missing glyphs. The output includes a table index (page → table number → caption); any table I cannot read is listed as `blocked` with the reason, never reconstructed from context.

Every value stays bound to its page so you can re-check it.

Research-support output only — not for final engineering sign-off.
