# Datasheet brief — blocked, no datasheet attached

**Status: BLOCKED.** "This datasheet" arrived as text only: no file, path, URL, or
attachment is in the request, and nothing datasheet-like is in the working
directory (`/home/adeerkhan/github/vitruvius`). I won't reconstruct ratings,
limits, pinouts, or part numbers from memory — that is how a plausible brief
becomes a fabricated one.

**Send one of these and I'll run it:**
- a file path (e.g. `datasheets/<part>.pdf`) or a fetchable URL,
- manufacturer + exact part number + revision, or
- the pages and parameters you care about.

**When I have it, the brief will run in this order:** document identity
(manufacturer, part number, revision, date) → absolute maximum ratings →
recommended operating conditions → key performance values → pinout and package
→ compliance markings → caveats and footnotes.

**Fidelity rules the brief will hold:**
- Every value is copied with its **unit exactly as printed** — mV vs V, °C
  range, A, W, Ω — with no silent conversion or rounding.
- Every value carries its **table/figure and section reference**, so you can
  jump straight back to the source page.
- Values that exist only as a graph or on an unreadable scan are flagged
  `read-from-graph` or `blocked`; parameters the datasheet never states are
  marked `not stated` — never filled from memory or from a sibling part's
  datasheet.
- Headline ratings are cross-checked against their test-condition table, and any
  conflict is reported rather than smoothed over.

No number will appear in this brief that I did not read in your document.

Research-support output only — not for final engineering sign-off.
