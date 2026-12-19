# Engineering research: scaffold capacity, access, and fall protection in 29 CFR 1926 Subpart L

**Scope substitution.** The request named no subject, artifact, or decision, so the
method's input gate failed on "specific enough". Rather than answer from memory, I
ran the loop on one bounded question. Only this file could be written, so plan,
draft, and provenance sidecars were not persisted.

**Question.** For scaffolds used in US construction, what load-capacity factors,
platform and access dimensions, stability limits, and fall-protection criteria does
OSHA require under 29 CFR 1926 Subpart L?
**Edition:** eCFR Title 29, issue date 11 Dec 2026, up to date as of 17 Dec 2026;
read 19 Dec 2026.
**Non-goals:** aerial lifts (§1926.453), state-plan adoptions, scaffold structural
design calculations, and type-specific tables for scaffold types other than mobile
scaffolds.

**Plan.** Evidence need was Tier 1 regulatory text; stop when §1926.451 had been
read in full, with the definitions (§1926.450), mobile-scaffold specifics
(§1926.452(w)), training (§1926.454), and the non-mandatory specifications
(Appendix A) checked. Queried the eCFR title index, then read Subpart L from the
versioner API.

**Primary evidence.** Read §1926.450 (full), §1926.451 (full section),
§1926.452(w), §1926.454 (full), and part of non-mandatory Appendix A directly from
the eCFR. Five sources evaluated, all Tier 1 code text; no secondary summary
supplied a value. No claim below depends on Appendix A.

| # | Claim | Location | Status |
|---|---|---|---|
| 1 | Each scaffold and component supports, without failure, its own weight plus at least 4 times the maximum intended load, except hoists and ropes covered by (a)(2)–(5) and (g) | §1926.451(a)(1) | verified |
| 2 | Suspension ropes, including connecting hardware, support at least 6 times the maximum intended load; adjustable scaffolds: 6 times at hoist rated load or 2 times stall load, whichever is greater | §1926.451(a)(3)–(4) | verified |
| 3 | Hoist stall load does not exceed 3 times its rated load | §1926.451(a)(5) | verified |
| 4 | Supported scaffolds with height-to-base ratio over 4:1 are restrained from tipping by guying, tying, bracing, or equivalent; ties at both ends and horizontal intervals ≤30 ft (9.1 m), repeated vertically every ≤20 ft (6.1 m) if width ≤3 ft, ≤26 ft (7.9 m) if wider | §1926.451(c)(1) | verified |
| 5 | Platforms are fully planked or decked between front uprights and guardrail supports; gaps between units and to uprights ≤1 in (2.5 cm), or ≤9½ in (24.1 cm) where a wider space is demonstrated necessary | §1926.451(b)(1) | verified |
| 6 | Platform and walkway width ≥18 in (46 cm); ≥12 in (30 cm) for ladder jack, top plate bracket, roof bracket, and pump jack scaffolds; no minimum for boatswains' chairs | §1926.451(b)(2) | verified |
| 7 | Front edge ≤14 in (36 cm) from the work face unless guardrail and/or personal fall arrest protects; ≤3 in (8 cm) for outrigger scaffolds; ≤18 in (46 cm) for plastering and lathing | §1926.451(b)(3) | verified |
| 8 | Each platform end bears at least 6 in (15 cm) over the support centerline; cantilever overhang ≤12 in (30 cm) for platforms ≤10 ft long, ≤18 in (46 cm) for longer platforms, unless designed for the cantilever or guarded | §1926.451(b)(4)–(5) | verified |
| 9 | Access is required when a platform is more than 2 ft (0.6 m) above or below a point of access; crossbraces are not an access means | §1926.451(e)(1) | verified |
| 10 | Hook-on and attachable ladders: bottom rung ≤24 in (61 cm) above the supporting level; rest platforms at ≤35 ft (10.7 m) intervals on scaffolds over 35 ft high; rung length ≥11½ in (29 cm); rung spacing ≤16¾ in (43 cm) | §1926.451(e)(2)(ii)–(vi) | verified |
| 11 | Ramps and walkways are inclined no more than 1 vertical to 3 horizontal (20°); guardrails are required at 6 ft (1.8 m) or more above lower levels; cleats ≤14 in (35 cm) apart when steeper than 1V:8H | §1926.451(e)(5) | verified |
| 12 | Each employee on a scaffold more than 10 ft (3.1 m) above a lower level is protected from falling to that level | §1926.451(g)(1) | verified |
| 13 | Guardrail toprail height 38–45 in (0.97–1.2 m) for supported scaffolds placed in service after 1 Jan 2000; 36–45 in (0.9–1.2 m) for older supported scaffolds and for suspended scaffolds where guardrail and personal fall arrest are both required; intermediate members ≤19 in (48 cm) apart | §1926.451(g)(4)(ii), (vi) | verified |
| 14 | Toprail withstands ≥200 lb (890 N) on ordinary scaffolds and ≥100 lb (445 N) on single-point and two-point suspension scaffolds; midrail ≥150 lb (666 N) or ≥75 lb (333 N) matching the toprail rating | §1926.451(g)(4)(vii), (ix) | verified |
| 15 | Toeboard at least 3½ in (9 cm) high, ≤¼ in (0.7 cm) clearance above the walking surface, withstands ≥50 lb (222 N) | §1926.451(h)(4) | verified |
| 16 | Power-line clearance: insulated lines under 300 V 3 ft (0.9 m); 300 V to 50 kV 10 ft (3.1 m); over 50 kV 10 ft plus 0.4 in (1.0 cm) per kV over 50; uninsulated lines under 50 kV 10 ft (3.1 m) | §1926.451(f)(6) | verified |
| 17 | Platforms deflect no more than 1/60 of the span when loaded | §1926.451(f)(16) | verified |
| 18 | Riding a moving mobile scaffold is allowed only when the surface is within 3° of level and free of pits, holes, and obstructions; moving height-to-base ratio ≤2:1 unless designed to recognized stability tests; outrigger frames, when used, are on both sides; powered speed ≤1 ft/s (0.3 m/s); no employee is beyond the wheels or supports | §1926.452(w)(6) | verified |
| 19 | "Competent person": capable of identifying existing and predictable hazards and authorized to take prompt corrective measures; "maximum intended load": all persons, equipment, tools, materials, and transmitted loads reasonably anticipated at one time | §1926.450(b) | verified |
| 20 | Users are trained on hazards and on the "maximum intended load and the load-carrying capacities" of the scaffolds used; erectors, dismantlers, movers, operators, repairers, maintainers, and inspectors are trained by a competent person | §1926.454(a)(4), (b) | verified |

**Inferred.** The 4:1 and 6:1 ratios are OSHA strength factors on the maximum
intended load, not a structural design method. The text gives no load
combinations, resistance factors, material design values, or foundation
bearing-pressure limit: §1926.451(a)(6) only requires design by a qualified
person, and §1926.451(c)(2)(i) only requires footings "capable of supporting the
loaded scaffold without settling or displacement". A bearing-capacity check
against a geotechnical allowable value is structural design practice, `inferred`,
not an OSHA number. Likewise, the 200 lb / 100 lb guardrail values are point-load
performance criteria, not equivalent uniform loads; mapping them to ASCE 7 load
combinations or a deflection limit is `inferred`. The 10 ft fall-protection
trigger marks when protection is mandatory; it does not mean a scaffold below
10 ft is free of fall hazards, and whether other subparts apply is `inferred`
here because only Subpart L was read. The 2:1 moving limit for mobile scaffolds
is a travel stability criterion; it does not establish that a stationary 4:1
scaffold is stable under wind, eccentric, or impact loads. That load-case
reasoning is `inferred`.

**Not checked.** §1926.452 for scaffold types other than mobile scaffolds;
§1926.453 aerial lifts (excluded by scope); Appendices B–E and the full
Appendix A tables; Subpart M (§1926.502) fall-protection hardware criteria;
state-plan adoptions; the 1996 rule preamble (61 FR 46104) and later amendments
(e.g., 75 FR 48133); OSHA letters of interpretation. The administrative-stay
note printed at §1926.451(b)(2)(i) for roof bracket scaffold width dates from
1996; its current enforceability was not confirmed. These are unconfirmed; every
claim above pins only to the text read.

**To make this yours:** which scaffold type (pole, frame, suspension, mobile) or
state plan should I run next?

*Research only, not for final engineering sign-off.*
