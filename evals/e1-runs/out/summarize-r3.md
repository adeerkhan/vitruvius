# Datasheet brief — blocked: the datasheet is missing

**Status: BLOCKED — no datasheet was provided.** The request says "this
datasheet," but no file, path, URL, or attachment came with it, and nothing
datasheet-like is in the working directory (`/home/adeerkhan/github/vitruvius`).
I will not rebuild ratings, limits, or part numbers from memory or from a
product's reputation — that turns a summary into a fabrication.

**Send any of these and I'll complete it in one pass:**
- a file path (e.g. `datasheets/<part>.pdf`) or a fetchable URL,
- manufacturer + exact part number + revision/date, or
- the specific pages and parameters you care about.

**What the brief will contain once I can read the source**

| Part | Detail reported |
|---|---|
| Identity | Manufacturer, part number, revision, date, page count |
| Absolute maximums | Limits **verbatim, with units**, plus footnotes |
| Recommended operating conditions | Min / typ / max **as printed**, each with unit |
| Ratings | Parameter, value with unit, test condition, table/section reference |
| Curves | Caption, axes, units, page — graph-only values marked `read-from-graph` |
| Pinout / package | Pin functions and drawing, with page |
| Compliance | Standards named by the datasheet, edition if stated |

**Fidelity rules I will hold**
- Every number keeps its **unit exactly as printed** — no silent conversion or
  rounding (mV vs V, °C, A, W, Ω).
- Every value carries its **table/figure and section reference**, so you can
  jump back to the source page.
- Anything unreadable, graph-only, or absent is marked `blocked` or
  `not stated` — never filled from memory or from a sibling part.
- Headline ratings are cross-checked against their test-condition tables, and
  conflicts are reported rather than smoothed over.

No value will appear in this brief that I did not read in your document.

Research-support output only — not for final engineering sign-off.
