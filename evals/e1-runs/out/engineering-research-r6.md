# Engineering research: control of hazardous energy (lockout/tagout) in 29 CFR 1910.147

**Scope substitution.** The request named no subject, artifact, or decision, so the
method's input gate failed on "specific enough". Rather than answer from memory, I
ran the loop on one bounded question. Only this file could be written, so plan,
draft, and provenance sidecars were not persisted; the run is delivered in
degraded mode with the plan and provenance recorded inline.

**Question.** For US general-industry servicing and maintenance, when does the
lockout/tagout standard apply, what must an energy control program contain, and
what does the electrical work-practice standard add when the energy is electrical?
**Edition:** eCFR Title 29, issue date 11 Dec 2026, up to date as of 17 Dec 2026;
read 20 Dec 2026.
**Non-goals:** construction (29 CFR 1926 Subpart K), maritime employment, electric
power generation/transmission/distribution (§1910.269), state-plan adoptions,
machine-guarding design, and lockout hardware product selection.

**Plan.** Evidence need was Tier 1 regulatory text; stop when §1910.147 had been
read in full (scope, definitions, program requirements, application sequence, and
the non-mandatory Appendix A) and the electrical cross-reference in §1910.333(b)
had been read. Four queries: the eCFR title index for the current edition, §1910.147,
§1910.333, and an OSHA summary page. The OSHA page was unreachable (blocked), so
no Tier 2 summary was read; every value below comes from Tier 1 text.

**Primary evidence.** Read §1910.147 in full from the eCFR versioner API, including
its definitions in (b) and Appendix A, and read §1910.333 in full. Five documents
evaluated (title index, §1910.147 main text, Appendix A, §1910.333(b), §1910.333(c)),
all Tier 1 code text. No secondary summary supplied a value; no claim below depends
on the non-mandatory Appendix A.

| # | Claim | Location | Status |
|---|---|---|---|
| 1 | Covers servicing and maintenance of machines or equipment where unexpected energization, start-up, or release of stored energy could injure employees; establishes minimum performance requirements | §1910.147(a)(1)(i) | verified |
| 2 | Does not cover construction or agriculture, maritime employment (parts 1915/1917/1918), electric-utility installations, electrical hazards in electric-utilization installations (Subpart S), or oil and gas well drilling and servicing | §1910.147(a)(1)(ii)(A)–(E) | verified |
| 3 | Normal production operations are outside the standard; servicing during production is covered only if an employee must remove or bypass a guard or other safety device, or place any body part into the point of operation or an associated danger zone | §1910.147(a)(2)(ii)(A)–(B) | verified |
| 4 | Minor tool changes, adjustments, and other minor servicing that are routine, repetitive, and integral to production are excepted if alternative measures provide effective protection | §1910.147(a)(2)(ii) Note | verified |
| 5 | Cord-and-plug equipment is excluded when unplugging controls the exposure and the plug is under the exclusive control of the servicing employee | §1910.147(a)(2)(iii)(A) | verified |
| 6 | The energy control program consists of energy control procedures, employee training, and periodic inspections | §1910.147(c)(1) | verified |
| 7 | Lockout is required where the device can be locked, unless the employer demonstrates tagout gives full employee protection; after 2 Jan 1990, new machines and those undergoing replacement, major repair, renovation, or modification must accept a lockout device | §1910.147(c)(2)(ii)–(iii) | verified |
| 8 | A documented procedure is required, except where all eight conditions hold, including a single readily identified energy source, no stored energy, a single lock under exclusive employee control, no hazards to other employees, and no prior accidents | §1910.147(c)(4)(i) and Note | verified |
| 9 | The procedure must state scope, purpose, authorization, rules, techniques, and enforcement means, with steps for shutdown/isolation, device placement/removal/transfer and responsibility, and verification testing | §1910.147(c)(4)(ii)(A)–(D) | verified |
| 10 | Tagout attachment means must be non-reusable, hand-attachable, self-locking, and non-releasable with a minimum unlocking strength of no less than 50 lb (222 N), equivalent in design to a one-piece, all-environment-tolerant nylon cable tie | §1910.147(c)(5)(ii)(C)(2) | verified |
| 11 | Lockout and tagout devices are standardized within the facility in at least one of color, shape, or size (tags also in print and format) and identify the employee applying them | §1910.147(c)(5)(ii)(B), (D) | verified |
| 12 | Periodic inspection is at least annual, by an authorized employee other than the one(s) using the procedure; tagout inspections include affected employees; certification records the machine or equipment, date, employees included, and inspector | §1910.147(c)(6)(i)–(ii) | verified |
| 13 | Training covers hazardous energy sources, type and magnitude, and isolation methods for authorized employees; purpose and use for affected employees; retraining follows job, machine, or procedure changes or observed deviations; certification keeps each employee's name and training dates | §1910.147(c)(7)(i)–(iv) | verified |
| 14 | Lockout or tagout is performed only by the authorized employees doing the servicing or maintenance, and affected employees are notified before controls are applied and after they are removed | §1910.147(c)(8)–(9) | verified |
| 15 | The procedure follows a fixed sequence: preparation, orderly shutdown, isolation, application of lockout/tagout devices to each energy isolating device, stored-energy control, and verification of isolation before work | §1910.147(d)(1)–(6) | verified |
| 16 | Stored or residual energy is relieved, disconnected, or restrained; where reaccumulation is possible, isolation is verified until the work is completed or accumulation can no longer occur | §1910.147(d)(5) | verified |
| 17 | Before restoration, the area is inspected, employees are confirmed safely positioned, affected employees are notified after removal, and each device is removed by the employee who applied it | §1910.147(e)(1)–(3) | verified |
| 18 | The removal exception requires an employer-directed, documented procedure that verifies the applier is not at the facility, makes all reasonable efforts to contact the employee, and ensures the employee knows before resuming work | §1910.147(e)(3) Exception (i)–(iii) | verified |
| 19 | Testing or positioning with devices temporarily removed repeats the sequence: clear tools and materials, remove employees, remove devices, energize and test, then deenergize and reapply controls | §1910.147(f)(1)(i)–(v) | verified |
| 20 | On-site and outside employers inform each other of their lockout/tagout procedures, and the on-site employer ensures its employees comply with the outside employer's restrictions | §1910.147(f)(2)(i)–(ii) | verified |
| 21 | Group lockout must give protection equivalent to personal devices, vest responsibility in an authorized employee, and require each authorized employee to affix and remove a personal device on the group device or lockbox | §1910.147(f)(3)(ii) | verified |
| 22 | Shift or personnel changes use specific procedures for the orderly transfer of protection between off-going and oncoming employees | §1910.147(f)(4) | verified |
| 23 | Under the electrical work-practice standard, deenergized conductors that are not locked or tagged are treated as energized | §1910.333(b)(1) | verified |
| 24 | Electrical lockout/tagout procedures complying with §1910.147(c)–(f) are deemed to comply with §1910.333(b)(2) if they address electrical hazards and add §1910.333(b)(2)(iii)(D) and (b)(2)(iv)(B) | §1910.333(b)(2) Note 2 | verified |
| 25 | Deenergization verification requires a qualified person to test the circuit; for circuits over 600 V nominal, test equipment is checked immediately before and after the test | §1910.333(b)(2)(iv)(B) | verified |
| 26 | A lock without a tag is permitted only for one deenergized circuit or equipment, a lockout not extending beyond the work shift, and employees familiar with the procedure | §1910.333(b)(2)(iii)(E) | verified |
| 27 | Definitions: an energy isolating device is a mechanical device that physically prevents transmission or release of energy; push buttons, selector switches, and other control-circuit devices are not energy isolating devices; authorized employees lock or tag out to service equipment, affected employees operate it or work in the area under lockout/tagout | §1910.147(b) | verified |

**Inferred.** The standard is performance-based ("minimum performance
requirements"), so the words "equivalent", "full employee protection", and
"level of protection equivalent to" carry no numeric criterion; judging whether a
tagout or group-lockout scheme is equivalent is professional judgment, `inferred`.
The 50 lb value is the tag attachment's unlocking strength, not a lock's holding
capacity: §1910.147(c)(7)(ii)(A) states that tags provide no physical restraint,
so treating 50 lb as a substitute for a lock's strength is `inferred` as incorrect
in practice, though the text itself gives no lock-strength number. "At least
annually" is a maximum inspection interval, not a demonstration that annual
inspection is adequate for a given energy profile; adequacy is `inferred`. The
scope line for construction means construction LOTO is governed elsewhere
(29 CFR 1926 Subpart K), which was not read, so the exact construction
requirements stay `inferred`. For a machine with both electrical and mechanical
energy, §1910.147 and §1910.333 appear to layer rather than exclude each other
(the cross-reference deems procedures compliant only if they add the electrical
elements), but which standard governs a specific task depends on whether the
installation is an electric-utilization installation and whether the work is
servicing/maintenance; that case-by-case boundary is `inferred`.

**Not checked.** §1910.269 (electric power generation, transmission and
distribution) lockout/tagout, referenced by §1910.333(c)(3) Note; §1910.331–.335
definitions and training beyond §1910.333; 29 CFR 1926 Subpart K (construction) and
agriculture lockout/tagout; Subpart O machine guarding (§1910.212–.213) for normal
production operations; the Federal Register preambles and amendments cited at the
section end (54 FR 36687; 54 FR 42498; 55 FR 38685; 76 FR 24698; 76 FR 44265); OSHA
letters of interpretation and the compliance directive; state-plan adoptions; any
pending rulemaking. The attempted OSHA web summary was unreachable, so no Tier 2
source was read. These are unconfirmed; every claim above pins only to the text read.

**To make this yours:** which machine, energy type (electrical, hydraulic,
pneumatic, stored), or state plan should I run next?

*Research only, not for final engineering sign-off.*
