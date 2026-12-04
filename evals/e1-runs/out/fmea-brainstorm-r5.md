# FMEA Brainstorm — Generic Gearbox Assembly

**Scope:** a generic enclosed, oil-lubricated, parallel-shaft gearbox — helical
gears, rolling bearings, steel shafts with keyed or splined fits, cast or
fabricated housing, lip seals, bolted joints. No drawing, rating, load spectrum,
duty cycle, material/heat treatment, lubricant spec, or maintenance regime was
supplied, so this is a **qualitative screening brainstorm of documented modes,
not a formal FMEA and not an assessment of your unit**. Ratings are engineering
judgment, not statistical data. Research-only; not for final engineering
sign-off.

**To make this unit-specific, supply:** rated torque/speed and load spectrum,
gear geometry and quality grade, bearing selection and life target, lubrication
method and viscosity, duty cycle and environment, and the applicable rating
standard/edition. Occurrence (O) and detection (D) in particular cannot be
defended without those.

## Design-Level Failure Modes (ranked by RPN)

These modes trace to a rating method, a code-defined limit state, or a
well-documented failure mechanism in enclosed gear drives. RPN = S × O × D,
each 1–10.

| # | Component | Failure mode | Cause | Effect | S | O | D | RPN | Basis |
|---|-----------|--------------|-------|--------|---|---|---|-----|-------|
| 1 | Gear teeth | Root bending fatigue → tooth fracture | Repeated bending at the root fillet above the allowable for the load spectrum; stress concentration, misalignment edge load, case/core strength mismatch | Loss of drive, liberated debris, secondary bearing/seal damage | 9 | 4 | 6 | 216 | Standard-defined (gear root-stress rating, ISO 6336 / AGMA 2101 family) |
| 2 | Bearings | Rolling-contact fatigue spalling | Applied load beyond the rating-life basis, contamination, poor fit or preload, lubricant film loss | Vibration, heat, eventual seizure | 8 | 5 | 5 | 200 | Documented (bearing rating life, ISO 281; standard bearing failure mode) |
| 3 | Gear teeth | Contact-fatigue pitting | Contact (Hertzian) stress above the allowable; thin film or surface distress | Noise, progressive material loss, reduced capacity | 6 | 5 | 6 | 180 | Standard-defined (gear pitting rating) / Documented |
| 4 | Keys, keyways, splines | Fretting, wear, backlash growth | Reversing or pulsating torque, insufficient fit/preload, under-sized key | Impact loading, position error, crack initiation at keyway | 7 | 4 | 6 | 168 | Documented (keyed/splined joint practice) |
| 5 | Shafts / coupling alignment | Bending fatigue from misalignment or deflection | Shaft misalignment, long span, housing deflection, thermal growth | Shaft or coupling fracture, bearing and seal distress | 8 | 4 | 5 | 160 | Documented (alignment and shaft-fatigue practice) |
| 6 | Lubricant | Starvation or degradation | Low oil level, wrong viscosity/grade, overheating, blocked filter or passage | Scoring, accelerated wear, seizure | 9 | 4 | 4 | 144 | Documented (lubrication failure modes) |
| 7 | Gear teeth | Scoring / scuffing | Lubricant-film breakdown at high sliding velocity and bulk temperature | Rapid tooth-material removal, noise, loss of capacity | 8 | 3 | 6 | 144 | Standard-defined (scuffing resistance in gear rating) |
| 8 | Seals | Lip leakage or ingress | Lip wear, shaft runout, incompatible lubricant, pressure/breathing | Oil loss, contamination, housekeeping and safety issue | 7 | 5 | 4 | 140 | Documented (rotary-shaft seal practice) |
| 9 | Housing / bolted joints | Preload loss, fretting, distortion | Vibration loosening, joint relaxation, inadequate flange stiffness | Leakage, misalignment, loss of bearing preload | 7 | 4 | 5 | 140 | Documented (bolted-joint and housing practice) |
| 10 | Whole assembly | Resonance | Mesh or shaft excitation near a structural natural frequency | Noise, amplified dynamic load, faster fatigue | 7 | 3 | 6 | 126 | Documented mechanism; specific risk depends on this build |
| 11 | Assembly / erection | Incorrect shimming, preload, or alignment | Assembly error, missing check, uncontrolled build sequence | Premature bearing/seal failure, vibration, tooth edge load | 8 | 5 | 3 | 120 | Documented (build and commissioning practice) |

## Critical Items (RPN ≥ 200 or S ≥ 9)

- **Gear tooth root bending fatigue (RPN 216, S 9).** Verify root bending stress
  across the full load spectrum with the applicable gear rating method; confirm
  fillet geometry, case depth and core hardness, and shot-peening if used. Verify
  by rating calculation plus an overload/proof test and, where duty is severe,
  a strain-gauge or bench test.
- **Bearing spalling (RPN 200, S 8).** Confirm rating life at actual load and
  speed, check fit and internal clearance/preload, and verify lubricant film
  (viscosity ratio) and contamination control. Verify by bearing life
  calculation, oil cleanliness targets, and vibration/temperature monitoring.
- **Lubricant starvation (S 9, RPN 144).** Severity alone puts this in the
  critical set. Verify oil level and flow, correct grade, filter and breather
  condition, and sump temperature; add level/temperature interlocks or alarms
  where loss of lubrication could seize the drive.

## Moderate Items (RPN 100–200)

Pitting, keyway/spline fretting, shaft misalignment fatigue, scuffing, seal
leakage, bolted-joint loosening, resonance, and assembly error. Mitigations:
verify contact and bending stresses against the rating method; control fit,
preload and alignment at build; specify oil cleanliness and change intervals;
inspect seals and joints; check mesh and structural frequencies away from
operating orders; and use a documented shimming/alignment procedure with sign-off.

## Speculative Modes (separate from design-level risk)

These are inferred from analogy or generic practice only. No duty cycle,
geometry, or maintenance data was supplied, so they are **not** scored into the
ranked table.

| Component | Possible mode | Why it is speculative |
|-----------|---------------|-----------------------|
| Housing / gear mesh | Resonant excitation at a specific operating speed | No natural frequencies, mesh frequency, or speed range supplied |
| Bolted joints | Rate and sequence of preload loss | Depends on joint design, vibration level, and torque control not given |
| Seals | Leak rate and service interval | Depends on seal type, shaft finish/runout, and duty not given |
| Lubricant | Degradation rate at actual sump temperature | No oil spec, sump temperature, or change interval given |
| Instrumentation (if fitted) | False trip or missed alarm | No monitoring scheme or setpoints supplied |

## Assumptions and Limits

- Steady industrial duty, oil lubrication, no extreme temperature, shock, or
  contamination beyond normal industrial exposure.
- Helical parallel-shaft arrangement; other arrangements (bevel, planetary,
  worm) shift the governing modes.
- S, O, and D are judgments for screening; O and D need field or test data.
- RPN is a prioritization aid, not a probability. For safety-critical or
  high-power drives, follow with detailed rating calculations, FEA, and
  reliability testing.

## Basis and Verification

Failure-mode names come from established gear, bearing, shaft, seal, and
bolted-joint practice; the gear and bearing modes are the limit states addressed
by the ISO 6336 / AGMA 2101 and ISO 281 rating families. **No standard, drawing,
or datasheet was fetched or read for this screening**, and no unit-specific
value was verified: verification status is **blocked** pending the design inputs
listed at the top. Standard names identify the rating basis only; confirm the
applicable edition and the project's governing specification before relying on
any rating conclusion.

Research-only, not for final engineering sign-off.
