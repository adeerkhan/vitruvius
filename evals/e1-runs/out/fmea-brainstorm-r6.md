# FMEA Brainstorm — Gearbox Assembly

**Scope and basis.** No drawing, rating, duty cycle, mounting, lubricant, or safety classification was supplied, so this is a **class-level screen of an assumed enclosed parallel-shaft gearbox**, not an FMEA of a specific build. It lists mechanisms documented for this class of machine and ranks them under a stated duty assumption. Treat the ranking as a candidate list to resolve against your unit, not as a finding about your unit.

**Assumed system:** horizontal, foot-mounted, single- or two-stage helical/spur gearbox; oil-splash lubricated; rolling bearings; steel shafts; cast-iron housing; lip seals; keyed or splined connections; motor driven through a coupling; steady industrial duty with occasional starts; normal maintenance; not a personnel-lifting or otherwise safety-critical application. If any assumption is wrong, the severity and occurrence judgments move — most of all for vertical mounting, reversing or shock duty, washdown, VFD drive, or safety-critical service.

**Rating scale.** S = severity of the effect if the mode occurs (10 = catastrophic, loss of drive with secondary damage or a safety consequence). O = occurrence under the assumed duty (10 = frequent). D = detection difficulty before consequence (10 = no warning). RPN = S × O × D. Critical = RPN ≥ 200 or S ≥ 9; moderate = 100–199; low < 100.

> **What is measured and what is not.** Every mechanism below is design-level: it is named in a gear or bearing rating/damage standard, or is established assembly practice. The S values are consequence judgments. **The O and D values are placeholders for a normally loaded, annually inspected industrial unit — they are not field data, and they are what makes the RPN provisional.** A different duty cycle can reorder this table.

## Failure modes, provisional ranking

| # | Component | Failure mode | Cause | Effect | S | O | D | RPN | Basis |
|---|-----------|--------------|-------|--------|---|---|---|-----|-------|
| 1 | Gear teeth | Tooth root bending fatigue fracture | Repeated bending above allowable, misalignment/load concentration, sharp or rough root fillet, low core hardness | Tooth breaks out; loss of drive, debris, secondary gear and bearing damage | 9 | 4 | 6 | **216** | ISO 6336-3:2019; ISO 10825-1:2022 §6.3.1 |
| 2 | Bearings | Rolling-contact fatigue spalling | Load above rating life, contamination, poor fit or clearance, misalignment | Vibration, heat, seizure, shaft or seat damage | 8 | 5 | 5 | **200** | ISO 281:2007; ISO 15243:2017 §5.1 |
| 3 | Gear teeth | Macropitting | Contact stress above allowable, thin oil film, poor surface finish, misalignment | Noise, progressive flank loss, eventual tooth fracture | 7 | 5 | 5 | 175 | ISO 6336-2:2019; ISO 10825-1:2022 §6.2.3 |
| 4 | Installation / shaft train | Coupling misalignment | Poor shimming, soft foot, thermal growth, worn coupling | Bearing and seal load, shaft fatigue, vibration | 8 | 4 | 5 | 160 | Installation practice; ISO 20816-1:2016 (symptom) |
| 5 | Lubricant | Oxidation / degradation | High sump temperature, extended interval, water or metal catalysis | Varnish, sludge, reduced film, accelerated wear | 6 | 5 | 5 | 150 | Lubrication practice |
| 6 | Seals | Lip-seal leakage | Worn lip, shaft roughness or groove, pressure build-up, incompatible oil | Oil loss, ingress, slip hazard, starvation | 6 | 6 | 4 | 144 | Sealing practice |
| 7 | Fasteners / joints | Bolt loosening or fretting fatigue | Vibration, low preload, soft joint, thermal cycling | Housing distortion, leak, bearing misalignment | 6 | 4 | 6 | 144 | Bolted-joint practice |
| 8 | Bearings / seats | Fretting or creep on shaft or housing seat | Loose fit, thermal differential, vibration, insufficient clamp | Seat wear, misalignment, shaft damage | 6 | 4 | 6 | 144 | ISO 15243:2017 |
| 9 | Shafts | Bending fatigue at step, keyway, or press fit | Sustained misalignment or overhung load, stress concentration, surface damage | Sudden shaft fracture, loss of drive | 8 | 3 | 6 | 144 | Shaft design practice |
| 10 | Keys / keyways | Key shear, crushing, or keyway crack | Shock or reversing torque, undersized key, poor fit, sharp corner | Loss of torque transmission, shaft damage | 7 | 4 | 5 | 140 | DIN 6885-1 practice |
| 11 | Lubricant / internals | Particulate or water contamination | Breather, seal ingress, dirty fill, washdown | Abrasion, pitting, corrosion, sludge | 7 | 5 | 4 | 140 | Cleanliness practice; ISO 4406:2021 |
| 12 | Coupling | Flexible-element wear or failure | Misalignment, fatigue, overload, wrong coupling | Vibration, backlash, loss of drive, debris | 7 | 4 | 5 | 140 | Coupling practice |
| 13 | Whole unit | Overheating / insufficient heat rejection | High ambient, blocked cooling, overfill, wrong oil | Oil degradation, seal hardening, capacity loss, scuffing | 7 | 4 | 5 | 140 | ISO/TR 14179-1:2001 thermal rating |
| 14 | Lubricant | Starvation | Low level, leak, blocked passage or strainer, wrong mounting orientation | Scuffing, seizure, rapid wear | 8 | 4 | 4 | 128 | Lubrication practice |
| 15 | Gear teeth | Scuffing (severe adhesive wear) | Oil-film breakdown from high sliding speed or temperature, low viscosity, starvation | Rapid flank material loss, noise, seizure | 8 | 3 | 5 | 120 | ISO/TS 6336-20:2022; ISO 10825-1:2022 |
| 16 | Gear teeth | Abrasive or adhesive wear | Contaminated oil, inadequate lubricant, prolonged running-in | Tooth thinning, growing backlash, loss of capacity | 6 | 4 | 5 | 120 | ISO 10825-1:2022 |
| 17 | Splines | Wear and backlash growth | Misalignment, poor lubrication, reversing load, soft spline | Impact loading, noise, position error | 6 | 4 | 5 | 120 | Spline practice |
| 18 | Lubricant | Foaming / aeration | Overfill, wrong oil, poor return location, churning | Reduced film, oil loss through breather, erratic lubrication | 5 | 4 | 6 | 120 | Lubrication practice |
| 19 | Gear teeth | Tooth flank fracture or case crushing | Shallow case or inadequate core, subsurface defects, heavy load | Large tooth loss, debris, loss of drive | 8 | 2 | 7 | 112 | ISO 10825-1:2022 §6.2.4, §6.2.6 |
| 20 | Gear teeth | Plastic deformation (ridging, cold flow) | Heavy shock, soft flank, high temperature | Noise, contact-pattern loss, vibration | 6 | 3 | 6 | 108 | ISO 10825-1:2022 §8 |
| 21 | Housing | Bearing-bore wear or creep | Loose fit, vibration, inadequate clamping, soft housing | Misalignment, noise, heat, seal distress | 6 | 3 | 6 | 108 | Bearing/housing practice |
| 22 | Joints | Gasket or sealant leak | Relaxation, poor surface, overpressure | Oil loss, ingress, housekeeping | 5 | 5 | 4 | 100 | Sealing practice |
| 23 | Whole unit | Housing or structural resonance | Mesh-frequency harmonic or shaft critical near running speed | Noise, fatigue at mounts and joints | 7 | 2 | 7 | 98 | Rotordynamics practice |
| 24 | Bearings | Cage failure or seizure | Starvation, misalignment, high acceleration, wrong preload or clearance | Sudden seizure, debris, shaft damage | 8 | 3 | 4 | 96 | ISO 15243:2017; ISO 281:2007 |
| 25 | Whole unit | Overload or jam at output | Downstream blockage, start under load, shock torque | Tooth, key, shaft, or coupling overload | 8 | 3 | 4 | 96 | Application practice |
| 26 | Housing / breather | Blocked breather and pressure build-up | Dirt, paint, ice, overfill | Seal leakage, water ingress, oil loss | 6 | 3 | 5 | 90 | Sealing practice |

## Critical items (RPN ≥ 200 or S ≥ 9)

### 1. Gear tooth root bending fatigue — RPN 216, S 9

This is the highest-severity mode because a single tooth fracture can release debris into the mesh and turn a repairable gearbox into a write-off. The crack normally starts at the root fillet, where the bending stress and stress concentration are highest, and propagates under repeated load.

**Mitigation**
- Establish the actual torque/load spectrum, including starts, shock, and jam loads.
- Verify bending stress and safety factor with ISO 6336-3:2019 or AGMA 2001-D04, using the real load-distribution and dynamic factors.
- Control the root geometry: fillet radius, surface roughness, case depth and core hardness, and heat-treatment quality (including grinding temper or burns).
- Shot-peen the root if the margin is thin.
- Add a torque limiter or slip clutch if downstream jams are credible.
- Fit a magnetic drain plug and inspect filters and oil for debris.

**Verification**
- Independent rating calculation against the nameplate and load spectrum.
- First-article geometry check and metallography/hardness on a tooth section.
- Proof or overload test where the application warrants it.
- Periodic magnetic-particle inspection of teeth on critical units.

### 2. Bearing rolling-contact fatigue spalling — RPN 200, S 8

Spalling begins as subsurface or surface fatigue and progresses to vibration, heat, and seizure. It is ranked high because bearing loads are often accepted from a catalogue without being re-derived from the actual gear mesh and overhung loads.

**Mitigation**
- Derive bearing loads from gear forces, coupling loads, and any overhung sheave or belt load.
- Compute L10 and modified rating life Lnm per ISO 281:2007 with the lubrication and contamination factor; check static safety per ISO 76:2006 if shock is possible.
- Specify fits and internal clearance with the bearing manufacturer and ISO 286; control shaft and housing alignment.
- Set an oil cleanliness target (ISO 4406:2021), with suitable filtration and a protected breather.
- Monitor vibration per ISO 20816-1:2016, bearing temperature, and oil condition.

**Verification**
- Bearing-life calculation at the actual load spectrum, reviewed independently.
- Fit and clearance measurements at assembly.
- Commissioning vibration baseline and oil-cleanliness measurement.

## Moderate and low items

The remaining rows are genuine design-level risks but rank below the two above under the assumed duty. Mitigation is grouped because the same controls cover several rows.

- **Gear flank distress** (pitting, wear, scuffing, plastic deformation; rows 3, 15, 16, 20). Verify contact and scuffing capacity with ISO 6336-2:2019 and ISO/TS 6336-20:2022; specify the correct viscosity and EP/additive package; control filtration and running-in; check the contact pattern at assembly; inspect flanks and oil at service.
- **Shaft train and alignment** (misalignment, shaft fatigue, coupling, keys; rows 4, 9, 10, 12). Laser-align cold and hot, check for soft foot, select the coupling for the real torque and misalignment, and design fillets and keyways for fatigue. Verify with an alignment record, a vibration baseline, and non-destructive inspection where the consequence is high.
- **Lubrication and cleanliness** (degradation, contamination, starvation, foaming; rows 5, 11, 14, 18). Correct grade and fill level, filtered breather, level or flow monitoring, and oil sampling for viscosity, water, and ISO 4406 cleanliness. Verify against laboratory trends and commissioning cleanliness.
- **Bearings and seats** (fretting/creep, cage failure, bore wear; rows 8, 21, 24). Correct interference fits and clamp loads, alignment, and condition monitoring. Verify fit dimensions and vibration.
- **Sealing and fasteners** (seal leak, bolt loosening, gasket leak; rows 6, 7, 22). Correct seal type and shaft finish, controlled bolt preload, and joint surface quality. Verify with a leak test and a torque audit.
- **Thermal** (overheating; row 13). Check the thermal rating per ISO/TR 14179-1:2001, cooling air path, ambient, and oil level. Verify sump temperature at full load.
- **Housing and installation** (resonance, breather; rows 23, 26). Confirm that mesh-frequency harmonics are clear of structural natural frequencies, and size the breather and mounting for the environment. Verify with a vibration spectrum and a pressure/leak check.

## Speculative and unit-specific modes — not ranked

These are plausible for a gearbox but depend on design details not supplied. They are **not** design-level findings for your unit until the detail is confirmed; do not add them to the ranked list without that confirmation.

| Conditional mode | Applies if | Why it is not scored |
|---|---|---|
| Bearing electrical erosion | VFD-driven motor without shaft grounding or insulated bearings | Drive type unknown; not a generic oil/gear failure |
| False brinelling | Long storage, transport, or standstill with vibration | Depends on logistics and standstill regime |
| Oil starvation from mounting | Vertical or steeply angled shaft; upper bearing misses the oil level | Mounting orientation unknown; can raise severity sharply |
| Reverse-rotation lubrication failure | Pump-fed or directional splash lubrication | Rotation convention and lube system unknown |
| Water or chemical ingress | Washdown, outdoor, food, or marine environment | Environment unknown |
| Gear rim, web, or hub crack | Welded, bolted, or shrink-fitted gear blank; suspect heat treatment | Mode is documented (ISO 10825-1:2022 §6.3.2) but relevance depends on construction |
| Torsional or lateral critical speed | Mesh harmonic coincides with a shaft or train natural frequency | Needs inertia, stiffness, and coupling data |
| Overhung belt or sheave load | Belt drive rather than a coupling | Changes bearing reactions and shaft stress |
| Operator or maintenance error | Wrong oil grade, underfill or overfill, missed service | Human-factor rate unknown |
| Casting porosity leak | Porous or unimpregnated housing | Foundry quality and acceptance standard unknown |
| Tooth shear or foreign-object breakage | No ingress protection, no overload protection | Depends on protection and operating practice |
| Housing foot or foundation cracking | Soft foot, poor grouting, high vibration | Installation detail unknown |

## What would change this answer

- **Load spectrum** — continuous versus stop-start, shock, jam, and reversing duty change every occurrence estimate.
- **Speed and ratio** — sliding velocity drives scuffing and wear; mesh frequency drives resonance.
- **Gear geometry, material, and heat treatment** — module, helix angle, quality grade, case depth, and core hardness set bending and pitting capacity.
- **Bearing selection and life target** — a catalogue bearing chosen on C/P alone can still fail on lubrication or contamination.
- **Lubrication method and environment** — splash versus pressure feed, oil grade, filtration, ambient, and washdown.
- **Safety criticality** — a hoist, escalator, wind-turbine, or aerospace unit needs higher severity and formal verification, not this screening.

## Inputs needed for a unit-specific FMEA

Drawing or section view; gear data (module, tooth counts, ratio, helix angle, quality); material and heat treatment; power, speed, torque, and load spectrum; bearing designations; lubrication method and grade; mounting orientation; ambient and duty cycle; target life and reliability; safety classification; inspection and maintenance regime.

## Evidence status

**Design-level anchors:** ISO 6336-1/-2/-3:2019 (gear load capacity), ISO/TS 6336-20:2022 (scuffing; it supersedes the withdrawn ISO/TR 13989-1:2000), ISO 10825-1:2022 and ISO/TR 10825-2:2022 (gear damage nomenclature and supplementary causes), ISO 15243:2017 (bearing damage and failure modes), ISO 281:2007 and ISO 76:2006 (bearing life and static safety), ISO 4406:2021 (cleanliness), ISO 20816-1:2016 (vibration), ISO/TR 14179-1:2001 (thermal rating), DIN 6885-1 (keys), ISO 286 (fits).

**Verification:** partial. Titles and editions were checked for ISO 15243:2017, ISO 10825-1:2022, ISO 6336-3:2019, and ISO/TS 6336-20:2022; the remaining standards are cited as governing methods, not read for values in this run. No gear rating, bearing-life, thermal, or load calculation was performed, and all O/D/RPN values are unverified judgments. The mode list is standard-backed; the ranking is not.

Research-only — not for final engineering sign-off. For a safety-critical unit, follow with a detailed design review, rating calculations, and test or condition-monitoring evidence.
