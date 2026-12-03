# FMEA Brainstorm — Generic Gearbox Assembly

**Scope:** A generic enclosed, oil-lubricated gearbox (helical gears, rolling bearings, steel shafts, cast housing, lip seals). No specific loads were supplied, so this is a **generic screening brainstorm, not a formal FMEA**. Ratings are judgment, not statistics. Research-only; not for sign-off.

## Failure Modes (ranked by RPN)

| # | Component | Failure mode | Effect | S | O | D | RPN |
|---|-----------|--------------|--------|---|---|---|-----|
| 1 | Gear teeth | Root bending fatigue → tooth break | Loss of drive, debris | 9 | 4 | 6 | 216 |
| 2 | Bearings | Rolling-contact spalling | Vibration, seizure | 8 | 5 | 5 | 200 |
| 3 | Gears | Surface pitting / scuffing | Noise, capacity loss | 6 | 5 | 6 | 180 |
| 4 | Shafts/coupling | Misalignment → bending fatigue | Shaft fracture | 8 | 4 | 5 | 160 |
| 5 | Lubrication | Starvation / breakdown | Scoring, seizure | 9 | 4 | 4 | 144 |
| 6 | Shafts | Keyway fretting / crack | Torsional failure | 8 | 3 | 6 | 144 |
| 7 | Seals | Lip leakage | Oil loss, ingress | 7 | 5 | 4 | 140 |
| 8 | Housing | Resonance / vibration | Mount fatigue | 7 | 3 | 6 | 126 |

## Critical (RPN ≥ 200 or S ≥ 9)

- **Gear tooth root fatigue (216):** verify bending stress over the load spectrum; adequate fillet, case depth, peening; overload proof test.
- **Bearing spalling (200):** confirm L10 life at actual load/speed; verify film and alignment.
- **Lubrication failure (S9):** level/temperature monitoring, correct grade, fill/drain procedure.

## Moderate

Pitting, misalignment fatigue, keyway cracks, seal leaks, resonance, fastener loosening — mitigate with alignment checks, preload control, seal inspection, vibration monitoring.

## Assumptions

Steady industrial duty, oil lubrication, no extreme temperature or shock. Refine once loads, materials, and duty cycle are known.
