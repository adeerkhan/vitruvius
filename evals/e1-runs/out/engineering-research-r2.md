# Engineering research: guardrail criteria in 29 CFR 1910 Subpart D

**Scope substitution.** No subject or artifact was named, so the input gate failed. I
ran the loop on one bounded question instead. Only this file could be written, so
plan and provenance sidecars were not persisted.

**Question.** On US general-industry walking-working surfaces, when is fall
protection required, and what height, opening, and strength criteria must
guardrails meet?
**Edition:** eCFR Title 29, current to 1 Dec 2026; read 3 Dec 2026.
**Non-goals:** construction (1926 Subpart M), scaffolds (1926 Subpart L), state
plans.

**Primary evidence.** Read §1910.28(b)(1) and §1910.29(b), (f) from the eCFR
versioner API. Tier 1 code text; no secondary summary supplied a value.

| # | Claim | Location | Status |
|---|---|---|---|
| 1 | Fall protection at an unprotected edge ≥4 ft (1.2 m) above a lower level | §1910.28(b)(1)(i) | verified |
| 2 | Top rail 42 in (107 cm) ±3 in above the surface | §1910.29(b)(1) | verified |
| 3 | Midrail midway; openings ≤19 in (48 cm) | §1910.29(b)(2) | verified |
| 4 | Top rail sustains 200 lb (890 N) down or out, within 2 in of its edge | §1910.29(b)(3) | verified |
| 5 | Under that load the top rail stays ≥39 in (99 cm) | §1910.29(b)(4) | verified |
| 6 | Midrails sustain 150 lb (667 N) in any direction | §1910.29(b)(5) | verified |
| 7 | Rails ≥0.25 in (0.6 cm); steel and plastic banding barred | §1910.29(b)(8)–(9) | verified |
| 8 | Handrail 30–38 in; stair rail ≥42 in if installed from 17 Jan 2017 | §1910.29(f)(1) | verified |

**Inferred.** The 200 lb and 150 lb values are OSHA test loads, not a design basis.
Sizing members to ASCE 7 or IBC combinations is design work I did not read; it
stays `inferred`.

**Not checked.** State-plan adoptions; scaffold guardrails, routed to 1926 Subpart
L by the note to (b); the 6 Apr 2026 proposed rule on fixed-ladder deadlines
(91 FR 17165), which is not final and does not amend (b). The 2016 final rule full
text (81 FR 82494) returned an access page, so only its metadata was confirmed.

**To make this yours:** general industry (1910) or construction (1926)?

*Research only — not for final engineering sign-off.*
