# Bearing Selection and Power Transmission — Gearbox

**Design basis missing.** No power, speed, ratio, duty cycle, life target, or reliability was supplied. Below is method plus one datasheet anchor, not a selection. Selections are `inferred`; the design factor is `blocked`.

**1. Rate the mesh first — bearing loads follow.** Basis: ANSI/AGMA 2001-D04 (R2016) for pitting and bending (Ko, Kv, Ks, Km, KB, I, J, ZN, YN), or ISO 6336-1/-2/-3:2019 as the international equivalent. The systems are not interchangeable; pick one and pin its edition. **AGMA 2001-D04 §11 states SH and SF are not fixed by the standard — a minimum is normally established by agreement between manufacturer and purchaser.** Your design factor is therefore `missing`; no life number below is a design result.

**2. Bearings.** ISO 281:2007 §9: Lnm = a1·aISO·L10, L10 = (C/P)^p, p = 3 ball, 10/3 roller. Reliability factors per ISO 281:2007 Table 1: a1 = 0.64 at 95 %, 0.25 at 99 %. The 0.62/0.21 values in many catalogues are the superseded 1990 edition; mixing editions invalidates the result (19 % at 99 %). Static check per ISO 76:2006 §9: s0 = C0/P0 (ball 0.5–2, roller 1–4 by load certainty and deformation tolerance).

**3. Datasheet anchor, SKF 6208** (40 × 80 × 18 mm): C = 32.5 kN, C0 = 19 kN, Pu = 0.8 kN, limiting speed 11 000 r/min. At an assumed P = 5 kN, L10 = (32.5/5)³ = 275 × 10⁶ rev. Arithmetic only: P is assumed and aISO unset, so this neither selects nor rejects 6208.

**4. Transmission.** Mesh torque T = 9550·P/n (N·m, kW, r/min) → tangential load → shaft and bearing reactions. Size shafts on torque, then check deflection and slope at the mesh. Keys per DIN 6885-1 / ISO 773, verified in shear and bearing pressure. Add thermal rating per ISO/TR 14179-1:2001 and AGMA 6013-B16; heat and lubrication usually govern before fatigue.

**Sources.** AGMA 2001-D04 §11, ISO 6336-1/-2/-3:2019, ISO 281:2007 §9.2, ISO 76:2006 §9, ISO/TR 14179-1:2001, SKF 6208 datasheet: `verified`. Key sizing values: `blocked`. Research only — not for final design sign-off.
