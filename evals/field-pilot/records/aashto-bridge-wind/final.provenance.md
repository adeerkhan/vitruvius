# Provenance — aashto-bridge-wind

**Date:** 2026-12-03

**Question (verbatim):** What does the repository's AASHTO LRFD reference say about wind
loads on long-span bridges, and where do the provisions stop short of a site-specific
study? Cite the reference.

## Sources consulted

- `skills/standards-lookup/references/aashto-lrfd.md` — read in full (86 lines).
- `skills/civil/SKILL.md` — read in full (80 lines).

No other source was opened. No web access was used; no external standards portal was
queried.

## Sources accepted

Both. Each was read end-to-end rather than excerpted, so negative claims ("the file does
not say X") are bounded by an exhaustive read of the stated line range.

**Nature of the accepted source — stated plainly:** `aashto-lrfd.md` is a *summary and
index* of AASHTO LRFD (scope, section table, HL-93 values, cross-code conflicts,
jurisdiction notes). It is **not** the standard text. It is not, and does not claim to
be, a source for the content of any individual article. The AASHTO LRFD standard itself
is paywalled and absent from this repository (`aashto-lrfd.md:14-16`).

## Verification (what was checked, and how)

1. Read both permitted files completely with the read tool; line numbers as shown are
   the file's own.
2. Checked for wind content by scanning all 86 lines of the AASHTO reference for wind,
   span, long-span, site, terrain, and gust/flutter terms. Only line 27 mentions wind.
3. Checked `skills/civil/SKILL.md` for the article pointer and verification rules:
   wind is identified as "Art. 3.8" at lines 44-45; the read-the-provision rule is at
   lines 39-41; edition checks at 28-30.
4. Every claim in `final.md` carries an inline `path:line` anchor to one of those reads.
5. Art. 3.8's actual text was **not** checked and is not described anywhere in the
   output — the standard is not present.

## Claim counts

| Status | Count |
|---|---|
| verified | 8 |
| partial | 0 |
| blocked | 1 |
| unverified | 0 |
| inferred | 0 |
| failed | 0 |
| **Total** | **9** |

- **verified (8):** the Section 3 wind placement (`aashto-lrfd.md:27`); the Art. 3.8
  pointer and ASCE 7 warning (`skills/civil/SKILL.md:44-45`); Section 6 bridge-type scope
  (`aashto-lrfd.md:30`); paywall/no-API/cite-by-section (`aashto-lrfd.md:14-19`);
  read-the-provision rule (`skills/civil/SKILL.md:39-41`); edition-adoption requirement
  (`skills/civil/SKILL.md:28-30`); state-DOT modification warning
  (`aashto-lrfd.md:67`, `:73-74`); and the bounded negative — no long-span,
  span-dependent, or site-specific wind content anywhere in lines 1-86.
- **blocked (1):** the substance of Art. 3.8 and any long-span/site-specific-study
  trigger within it. The standard is paywalled and not in the repository, so this could
  not be read.

## Limitations

- The central finding is a *gap claim* about a summary document. It says the repo's
  reference does not address long-span wind; it does **not** say AASHTO LRFD lacks such
  provisions. AASHTO may well contain them in Art. 3.8 or elsewhere — that was not read.
- No edition-level or state-DOT variation was examined beyond the reference's own
  warning that such variations exist and can govern.
- No numeric values (load factors, exposure categories, drag coefficients, flutter
  criteria) are reported, because none appear in the permitted sources.
- Research-only; not for final engineering sign-off.

## Binding
Final artifact: final.md
Final SHA-256: 321ca4c426fce338b9aae28b8061d964142e2e03e804d0e354054506506588b2
Final bytes: 2742
GOAL-CHECK: E2E: scope=pass prompt=pass gates=G1:gap,G2:pass,G3:gap flaws=1 resolved=0 unresolved=0 ran=verified final/provenance/plan/manifest hashes and bytes; read all four; reopened both cited sources; grepped for craft, GOAL-CHECK, and binding fields
