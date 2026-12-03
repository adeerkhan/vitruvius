## Verdict: PARTIAL
MACHINE_VERDICT: PARTIAL | FLAW: omission | CONFIDENCE: 0.82 | CHECKS_PASSED: 7/8 | LINE_PINNED: 8/8

## Evidence Trail
- **1 Applicability — pass.** `skills/standards-lookup/references/aashto-lrfd.md:27` places wind in Section 3 and `skills/civil/SKILL.md:44` names Art. 3.8.
- **2 Units/signs — pass.** No numeric wind value is asserted, so no conversion can be wrong.
- **3 Completeness — FAIL.** The final cites `aashto-lrfd.md:14-19` but drops `:15-18` (free state DOT companions); it never names the 9th edition at `:21` and has no Sources section.
- **4 Missing factors — pass.** `aashto-lrfd.md:46` shows the file's factors are generic, not wind; the final claims no wind factors.
- **5 Calculation integrity — pass.** No arithmetic is asserted.
- **6 Source-to-claim fidelity — pass.** The negative claim holds on the stated wind frame.
- **7 Conflict check — pass.** `aashto-lrfd.md:65` and `skills/civil/SKILL.md:44` match the final's code separation.
- **8 Citation entailment — pass.** `aashto-lrfd.md:14,19` and `skills/civil/SKILL.md:39-41` entail the final's paywall and citation statements.
