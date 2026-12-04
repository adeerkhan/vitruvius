# FMEA Brainstorm — Gearbox Assembly

**Basis and scope:** no drawing, rating, load spectrum, duty cycle, mounting, or lubrication spec was supplied. This is a qualitative screen of **documented failure modes for an enclosed parallel-shaft gearbox** (helical gears, rolling bearings, steel shafts, cast housing, lip seals), drawn from general gear and bearing practice — not an assessment of a specific build. Severity (S, 1–10) is engineering judgment. Occurrence and detection are **not scored**, because both need load, life, environment, and inspection data that were not given; assigning them would be false precision, so no RPN is claimed.

## Failure modes (ranked by severity)

| # | Component | Failure mode | Cause | Effect | S | Evidence basis |
|---|---|---|---|---|---|---|
| 1 | Gear teeth | Root bending fatigue → tooth fracture | Repeated overload, misalignment, sharp root fillet, inadequate case depth or rating | Loss of drive, debris, possible seizure | 9 | Documented gear-rating failure mode |
| 2 | Lubricant | Starvation or breakdown | Low level, wrong viscosity, overheating, seal leak, no filtration | Scoring and rapid wear throughout | 9 | Documented lubrication failure mode |
| 3 | Gear teeth | Scoring / scuffing | Lube-film breakdown at high sliding speed, thin oil, overload | Rapid tooth loss, seizure | 8 | Documented gear failure mode |
| 4 | Bearings | Spalling or seizure | Inadequate rating life, contamination, poor fit, misalignment | Shaft play, heat, seizure | 8 | Documented bearing failure mode |
| 5 | Shafts | Bending fatigue at keyway or step | Coupling misalignment, overhung load, stress concentration, fretting | Shaft fracture, loss of drive | 8 | Documented / analogous shaft failure |
| 6 | Gear teeth | Surface pitting | Contact stress above allowable, thin film, misalignment | Noise, vibration, progressive spalling | 7 | Documented gear failure mode |
| 7 | Housing / shafts | Deflection and misalignment | Long bearing span, thin housing wall, thermal growth | Edge loading, seal and bearing distress | 6 | Documented / analogous |
| 8 | Keys / splines | Wear and backlash growth | Reversing load, undersized fit, fretting | Impact loading, position loss, noise | 6 | Analogous mechanical failure |
| 9 | Seals | Leak or ingress | Lip wear, incompatible oil, pressure or thermal load | Oil loss, contamination | 5 | Documented seal failure mode |
| 10 | Fasteners / joints | Loosening or fretting | Vibration, preload loss, thermal cycling | Housing distortion, leakage | 5 | Documented joint failure mode |

## Critical items (S ≥ 9) — action required

- **Gear tooth root fracture (S9).** Verify bending stress against the applicable gear-rating method over the real load spectrum; confirm fillet geometry, case depth, and material certification. Verification: rating calculation plus an overload/proof test; add debris or vibration monitoring.
- **Lubricant starvation/breakdown (S9).** Specify grade and fill level, and provide level/temperature monitoring and a filtration or oil-analysis interval. Verification: commissioning oil sample and a documented fill/drain procedure.

## Moderate items

Bearing spalling, scuffing, pitting, shaft fatigue, and seal leakage. Mitigate with alignment checks, controlled preload and fit, correct oil selection, seal inspection, and routine vibration/oil analysis.

## Speculative modes — kept separate from design-level risk

These are inferred by analogy or imagination, not established for this unit, and should not be treated as design-level risk until the drawing and duty data are available:

- Casting porosity or a housing crack from an undetected defect.
- A resonance whose trigger depends on an unknown mass/stiffness layout.
- A contamination ingress path specific to the plant environment.
- Sensor, control, or instrumentation failure, if the unit is monitored.

## Assumptions

Steady industrial duty, oil lubrication, no extreme temperature or shock, and a conventional parallel-shaft layout. Re-score occurrence and detection once loads, materials, duty cycle, environment, and maintenance regime are known.

Research-only; not for final engineering sign-off.
