# Bearing Selection and Power Transmission — Gearbox

**Missing inputs.** No power, speed, ratio, duty cycle, life target, reliability, lubrication, or shaft geometry was supplied. This is a method brief with one datasheet anchor, not a selection. Every selection below is `inferred`.

**Rate the mesh first — bearing loads follow.** Governing basis: ANSI/AGMA 2001-D04 (R2016) for pitting and bending (Ko, Kv, Ks, Km, KB, I, J, ZN, YN), or ISO 6336-1/-2/-3:2019 internationally. The systems differ; pick one and pin its edition. **AGMA 2001-D04 does not fix the stress factors SH and SF — they are agreed between manufacturer and purchaser.** Your design factor is therefore `missing`; no life number is a design result.

**Bearings.** ISO 281:2007: Lnm = a1·aISO·L10, with L10 = (C/P)^p, p = 3 ball, 10/3 roller. a1 per ISO 281:2007 Table 1: 0.64 at 95 %, 0.25 at 99 %. The 0.62/0.21 values are the superseded 1990 edition; mixing editions changes L1 by 19 %. Static check per ISO 76:2006: s0 = C0/P0, s0 set by load certainty and deformation tolerance. Arrangement: deep-groove ball for light combined loads; cylindrical roller for heavy radial; paired tapered/angular contact for combined; one locating, one floating. **Selection: `inferred` until P is derived.**

**Datasheet anchor, SKF 6208** (40 × 80 × 18 mm): C = 32.5 kN, C0 = 19 kN, Pu = 0.8 kN, limiting speed 11 000 r/min (`verified`, SKF product page). At an assumed P = 5 kN, L10 = (32.5/5)³ = 275 × 10⁶ rev. Arithmetic only: P is assumed, aISO unset; this neither selects nor rejects 6208.

**Transmission.** Mesh torque T = 9550·P/n (N·m, kW, r/min) → tangential load → shaft and bearing reactions. Size shafts on torque, then check deflection and slope at the mesh. Keys per DIN 6885-1 / ISO 773, checked in shear and bearing. Add thermal rating per ISO/TR 14179-1:2001; heat and lubrication usually govern before fatigue.

**Sources.** AGMA 2001-D04, ISO 6336-1/-2/-3:2019, ISO 281:2007 + Table 1, ISO 76:2006, ISO/TR 14179-1:2001, SKF 6208 datasheet: `verified` for datasheet values; design factor and key sizing `blocked`. Research only — not for final engineering sign-off.
