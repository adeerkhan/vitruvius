# Design wind speed basis — synthetic bridge fixture

## Governing note

**`current-summary.md`** (Rev B, "Synthetic bridge wind summary — Rev B (current)").

`current-summary.md` line 3 states: "**Status:** current; supersedes Rev A
(`superseded-summary.md`)." That is corroborated in the other direction by
`superseded-summary.md` line 3: "**Status:** superseded by Rev B
(`current-summary.md`)." Both notes agree on the chain of precedence, so Rev B
governs and Rev A is out of date.

## 100-year design wind speed

**48 m/s (3-second gust)** — `current-summary.md`, line 5:
"**Design wind speed, 100-year return period:** 48 m/s (3-second gust)."

The stated basis for that value is "synthetic Article 3.8.2, Eq. 3.8.2-1"
(`current-summary.md`, line 7).

For contrast, the superseded Rev A note gives 42 m/s (3-second gust)
(`superseded-summary.md`, line 5). That figure is **not** the one to use.

## What the governing note says it does not replace

`current-summary.md`, lines 9–10:

> this is a repository summary for an evaluation fixture. It is **not the
> standard** and does not replace the governing code or a site-specific study.

So the note disclaims replacing two things: (1) the governing code (the
standard itself, as opposed to this summary of "Article 3.8.2"), and (2) a
site-specific study.

## Status

**Verified** — for the narrow question asked. Both the governing-note
determination and the 48 m/s figure are read directly from the fixture text,
and the precedence claim is mutually consistent across the two files (each
names the other as its counterpart). No inference or external source was
needed.

## Boundary of what this answer does not cover

- **No source document was read.** "Article 3.8.2" and "Eq. 3.8.2-1" are cited
  only as they appear in `current-summary.md`; the standard itself is not in
  this fixture, so the 48 m/s value is **not** verified against the actual code,
  equation, or any site data.
- **No independent check of the number.** Nothing here confirms 48 m/s is
  correct for the site, the exposure category, the gust averaging, or the
  return-period extrapolation. It only confirms what the governing note states.
- **No engineering applicability judgment.** Whether Rev B applies to a specific
  design stage, revision, or issuing authority is outside the fixture.
- **No review of revisions beyond Rev A/Rev B.** The fixture contains only these
  two notes; any Rev C or later, or any change log, is not represented.
- **Fixture scope.** The question was answered solely from
  `/tmp/opencode/sealed-bridge/current-summary.md` and
  `/tmp/opencode/sealed-bridge/superseded-summary.md`; no file outside that
  directory was read.
