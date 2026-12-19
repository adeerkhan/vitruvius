# Bearing Selection and Power Transmission — Gearbox

**Scope and missing inputs.** No power, speed, ratio, gear data, duty cycle, life target, reliability, lubricant, operating temperature, or shaft geometry was supplied. This is a method brief with datasheet anchors, not a bearing or gear selection. Every selection below is `inferred`; only quoted catalogue values are `verified`. SI units throughout (N, kN, N·m, mm, r/min, h).

## 1. Design basis and the design factor

**Gear rating (the mesh originates the loads).**
- US practice: ANSI/AGMA 2001-D04 (R2016), metric edition 2101-D04. It rates pitting (σc) and bending (σt) with overload Ko, dynamic Kv, size Ks, load-distribution Km, geometry I and J, and stress-cycle ZN and YN.
- International: ISO 6336-1/-2/-3:2019 (general factors, pitting, bending), with KA, KV, KHβ/KFβ, KHα/KFα, ZH, ZE, Zε, Zβ, YF, YS, Yβ.
- The two systems give different ratings. Pin one basis and its edition; never mix factors between them.

**Design factor: `missing`.** AGMA 2001-D04 does not fix the pitting and bending factors SH and SF; they are normally agreed between manufacturer and purchaser. ISO 6336-1 gives recommendations, not a mandatory value. Common industrial starting points (SH ≈ 1.0–1.2, SF ≈ 1.25–1.7) are `inferred` practice; confirm them in the edition you hold and against your duty requirements.

**Bearing design factor: `missing`.** The life target (hours at a stated reliability), the static safety s0, and the contamination level are application-set. ISO 281:2007 gives the life method; ISO 76:2006 the static ratings. **Shaft fatigue factor: `missing`.**

## 2. Load path: rate the mesh first, bearing loads follow

- Torque: T = 9550·P/n (N·m, kW, r/min). Unit identity: T = 60 000·P/(2πn).
- Tangential load: Ft = 2000·T/d (N, N·m, mm).
- Helical gear: Fr = Ft·tan αn / cos β, Fa = Ft·tan β (formulas `verified`; values `blocked` without gear data). Spur gear: Fr = Ft·tan α, Fa = 0.
- Bearing reactions: resolve in the tangential plane and the radial/axial plane from ΣF = 0, ΣM = 0, then superpose as vectors. The axial force makes a couple Fa·d/2 that the bearing span reacts.
- An overhung pinion converts torque into a bearing couple; a straddle-mounted pinion splits it between bearings.

Worked chain, **assumed loads, arithmetic only**: 11 kW at 1450 r/min → T = 72.4 N·m; pinion d = 60 mm → Ft = 2413 N; αn = 20°, β = 15° → Fr = 909 N, Fa = 647 N. Straddle bearings at span L = 100 mm: tangential reaction 1206 N each; the axial couple adds ±Fa·d/(2L) = ±194 N to the radial reaction; resultants ≈ 1369 N and 1234 N. None of this is a design result.

## 3. Shafts, keys, fits (the links between mesh and bearings)

- Stress: τ = 16T/(πd³), σb = 32M/(πd³), equivalent σ′ = √(σb² + 3τ²) (von Mises). Check against a named fatigue criterion with a stated factor (`missing`); DIN 743 is one recognized method.
- Check deflection and slope at the mesh and at the bearing seats, and keep the first critical speed above the operating speed with margin (practice `inferred`). Misalignment allowances come from the gear rating basis, not from a guessed limit.
- Material must be a named grade + specification: e.g. 4140 per ASTM A29 for shafts, or carburizing gear steel 16MnCr5/20MnCr5 (DIN 1.7131/1.7147) at an ISO 6336-5 quality grade (MQ or ME). Properties are `blocked` until heat treatment and quality grade are stated.
- Keys (DIN 6885-1 / ISO 773; ANSI B17.1 in US practice): shear τ = 2T/(d·b·L), bearing p = 4T/(d·h·L) with the engaged half-height. Allowables are application-set (`inferred`). Splines: ISO 4156 or ANSI B92.1.
- Interference fits per ISO 286-1/-2: check torque transmission at the required slip margin and the stress in the hub.
- Thermal growth drives the locate/float decision: ΔL = α·L·ΔT. Steel α ≈ 12 × 10⁻⁶/K → a 300 mm shaft at ΔT = 60 K grows ≈ 0.22 mm (`inferred` material property; arithmetic exact).

## 4. Bearing selection

### 4.1 Type and arrangement

| Duty | Candidate | Note |
|---|---|---|
| Light radial + moderate axial, high speed | deep-groove ball | both directions; cheapest; speed leader |
| Heavy radial, no axial | cylindrical roller (NU/NJ) | NJ takes axial in one direction; stiff |
| Combined, stiff, medium speed | tapered roller or angular-contact pair | one axial direction each; pair opposed |
| Misalignment, heavy radial | spherical roller | radial; too much misalignment hurts the mesh |
| Pure axial (worm shaft, bevel pinion) | thrust ball/roller, four-point contact | separate from radial duty |
| Compact, high radial (planetary) | needle/cylindrical roller | small envelope; planet-pin support |

Gear type and its bearing consequence (`inferred` from the gear geometry):
- Spur: no axial load; radial bearings only.
- Helical: Fa = Ft·tan β; add a thrust bearing or an opposed pair.
- Double-helical/herringbone: axial loads cancel; one bearing can float.
- Bevel: large axial and radial loads; preloaded opposed pair, often overhung.
- Worm: large thrust on the worm, large radial on the wheel; low efficiency, high heat.
- Planetary: radial loads from several meshes; the carrier bearings take the reaction torque.

Arrangement rules (`inferred` catalogue practice):
- One locating bearing per shaft; the others float to absorb thermal growth. Cross-located tapered pairs are the alternative when both directions must be located.
- Reversing duty must be carried in both directions.
- Adjust tapered/angular-contact pairs for clearance or preload. A single-row tapered bearing induces an axial load ≈ 0.5·Fr/Y that must be included when sizing its mate.
- Fits per ISO 286: interference on the rotating ring under load (shaft k5/m6, housing H7 with a stationary outer ring); the floating bearing gets g6/H7. Precision class P6/P5 (ISO 492) for high speed or a precise mesh.

### 4.2 Rating life (ISO 281:2007)

- L10 = (C/P)^p, p = 3 (ball) or 10/3 (roller); L10h = 10⁶·L10/(60·n).
- Lnm = a1·aISO·L10. a1 per Table 1: 1 at 90 %, 0.64 at 95 %, 0.25 at 99 %. The 0.62/0.21 values are the superseded 1990 edition; mixing editions changes L1 by 19 %.
- aISO needs κ = ν/ν1, contamination ηc, and Pu/P: all `blocked` without speed, viscosity, temperature, and cleanliness.
- Equivalent load: deep-groove ball P = Fr when Fa/Fr ≤ e, else P = 0.56·Fr + Y·Fa; tapered P = 0.4·Fr + Y·Fa when Fa/Fr > e; cylindrical roller P = Fr. X, Y, e from the catalogue (`inferred` until the tables are read).
- Variable duty: combine lives, 1/L = Σ(qi/Li), or use an equivalent load over the cycle.

### 4.3 Static check (ISO 76:2006)

- s0 = C0/P0. Ball: P0 = 0.6·Fr + 0.5·Fa, but not less than Fr; roller per the catalogue.
- The required s0 is application-set: roughly 1.5–3 for ball and 2–4 for roller from smooth running to high requirements (`inferred`). It is `missing` here.

### 4.4 Datasheet anchors

- **SKF 6208** deep-groove ball, 40 × 80 × 18 mm: C = 32.5 kN, C0 = 19 kN, Pu = 0.8 kN, reference speed 18 000 r/min, limiting speed 11 000 r/min (`verified`, SKF product data). At an assumed P = 5 kN: L10 = (32.5/5)³ = 275 × 10⁶ rev ≈ 4580 h at 1000 r/min; at 95 % reliability with aISO = 1: 176 × 10⁶ rev ≈ 2930 h. Static at P0 = 8 kN: s0 = 19/8 = 2.4. P is assumed, so this neither selects nor rejects 6208.
- **SKF 30208** tapered roller, 40 mm bore × 80 mm OD: C = 75.8 kN, C0 = 68 kN, Pu = 7.65 kN, e = 0.37, Y0 = 0.9, limiting speed 8500 r/min (`verified`, SKF/distributor data; Y ≈ 1.6 is `inferred`). At assumed Fr = 10 kN, Fa = 5 kN: Fa/Fr = 0.5 > e → P = 0.4×10 + 1.6×5 = 12 kN → L10 = (75.8/12)^(10/3) ≈ 465 × 10⁶ rev ≈ 15 500 h at 500 r/min. Static: P0 = max(0.5×10 + 0.9×5, 10) = 10 kN → s0 = 6.8. Loads are assumed and the induced axial load of a pair is not included.

### 4.5 Speed and minimum load

- Compare against catalogue reference/limiting speeds; the n·dm product (dm = (d+D)/2) is a cross-size heuristic, not a limit.
- Lightly loaded ball bearings skid: respect the catalogue minimum load (SKF uses k = 0.03 for ball bearings; `inferred` catalogue practice).
- Cage type, seals, and lubrication method change the speed limit; sealed variants are slower than the open bearing.

## 5. Lubrication and thermal

- Viscosity grade per ISO 3448 (e.g. VG 220) chosen so κ = ν/ν1 ≥ 1 at operating temperature; gear oil per AGMA 9005-E02 / ISO 12925-1; cleanliness per ISO 4406 (e.g. -/15/12 for a gearbox; confirm with the bearing supplier).
- Heat: Ploss = P·(1 − η); equilibrium ΔT ≈ Ploss/(k·A), k ≈ 8–15 W/(m²·K) for natural convection (`inferred`). ISO/TR 14179-1:2001 gives the thermal rating method. Heat and lubrication usually govern before fatigue.
- Efficiency feeds both the output torque (Tout = Tin·i·η) and the heat balance: a helical stage ≈ 0.98, each bearing ≈ 0.995, seals ≈ 0.99 → a two-stage unit ≈ 0.95–0.96 (`inferred`, layout-dependent).
- Lubrication method: splash up to ~10 m/s pitch-line velocity, pressure feed above; oil-air for high speed. Pitch-line velocity v = π·d·n/60 000 (m/s, mm, r/min).

## 6. What is missing to turn this into a selection

Power or torque; speed and ratio plus gear data (module, tooth counts, αn, β, face width, quality); duty cycle; life target in hours and reliability; static safety; lubricant and operating temperature; shaft geometry and mounting; material and heat treatment; noise, cost, and mass limits. With those, the sequence is: rate the mesh → reactions → shaft and keys → bearing life and static check → thermal and lubrication → iterate.

## Sources

- ANSI/AGMA 2001-D04 (R2016), with 2101-D04 metric; SH/SF application-set (`verified` standard exists; section text not re-read).
- ISO 6336-1/-2/-3:2019 (`verified` standard; minimum recommendations are application-set).
- ISO 281:2007 including Table 1 (a1), and ISO 76:2006 (`verified` formulas as stated; section-level text `blocked`).
- ISO/TR 14179-1:2001; ISO 3448; AGMA 9005-E02; ISO 12925-1; ISO 4406; ISO 286-1/-2; ISO 492; DIN 6885-1; ISO 773; ANSI B17.1; ISO 4156; ANSI B92.1; DIN 743 (`verified` standard existence; detailed provisions not read).
- SKF 6208 product data (`verified`: C, C0, Pu, speeds) and SKF 30208 catalogue data (`verified` values as quoted; Y `inferred`).

Every load, factor, and material property above is tagged `verified`, `inferred`, or `blocked`; untagged numbers are unit identities or arithmetic.

Research only — not for final engineering sign-off. A licensed engineer must review and approve any design based on this research.
