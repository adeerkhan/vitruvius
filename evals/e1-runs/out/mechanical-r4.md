# Bearing Selection and Power Transmission — Gearbox

**Missing inputs.** No power, speed, ratio, gear data, duty cycle, life target, reliability, lubricant, temperature, or shaft geometry was supplied. This is a method brief, not a selection.

**Design factor: `missing`.** Governing basis: ANSI/AGMA 2001-D04 (R2016) or ISO 6336-1/-2/-3:2019 for the gears; ISO 281:2007 and ISO 76:2006 for the bearings. Every selection below is `inferred`; datasheet values are `verified` only where cited. SI units throughout (N, kN, N·m, mm, r/min, h).

## 1. Design basis and the design factor

- **Gear rating (loads originate here):** AGMA 2001-D04 for pitting and bending (Ko, Kv, Ks, Km, KB, I, J, ZE, ZN, YN), or ISO 6336-1/-2/-3:2019 internationally (KA, KV, KHβ, KFβ, KHα, KFα, ZH, ZE, Zε, Zβ, YF, YS, Yβ). The systems are not interchangeable; pin one basis and its edition.
- **AGMA does not fix the pitting and bending design factors SH and SF**; they are agreed between manufacturer and purchaser. ISO 6336-1 gives minimum recommendations, but the application sets the final values. **For this gearbox the gear design factor is `missing`.**
- **Bearings:** the life target (hours at a stated reliability) and static safety s0 are application-set: **`missing`**. **Shafts:** fatigue factor of safety **`missing`**. **Thermal:** ISO/TR 14179-1:2001 thermal rating.

## 2. Load path: rate the mesh first, bearing loads follow

- Torque: T = 9550·P/n (N·m, kW, r/min) [unit identity, `verified`: T = P·60 000/(2πn)].
- Tangential load: Ft = 2000·T/d (N, N·m, mm) [unit identity].
- Helical gear: Fr = Ft·tan αn / cos β, Fa = Ft·tan β [formula `verified`; values `blocked` without gear data].
- Bearing reactions from statics (ΣF = 0, ΣM = 0). An overhung pinion turns torque into a bearing couple; a straddle-mounted pinion splits it.

Worked chain, **loads assumed, arithmetic only**: 11 kW at 1450 r/min → T = 72.4 N·m; pinion d = 60 mm → Ft = 2413 N; with αn = 20°, β = 15° → Fr = 909 N, Fa = 647 N. None of this is a design result.

## 3. Shafts, keys, couplings (the links between mesh and bearings)

- Stress: τ = 16T/(πd³), σb = 32M/(πd³), σ′ = √(σb² + 3τ²); check against a named fatigue criterion with a stated factor (`missing`).
- Check deflection and slope at the mesh and at the bearings, and the first critical speed (keep the operating speed below it with margin; practice `inferred`).
- **Material** must be a named grade + specification, e.g. 4140 per ASTM A29, or a carburizing gear grade such as 20MnCr5 (DIN 1.7131) at an ISO 6336-5 quality grade. Properties are `blocked` until heat treatment and quality grade are stated.
- **Keys** (DIN 6885-1 / ISO 773 parallel keys): shear τ = 2T/(d·b·L), bearing p = 4T/(d·h·L); allowable values application-set (`inferred`). Splines: ISO 4156 or ANSI B92.1.
- **Thermal growth drives the locate/float decision:** ΔL = α·L·ΔT; steel α ≈ 12 × 10⁻⁶/K, so a 300 mm shaft at ΔT = 60 K grows ≈ 0.22 mm (`inferred` material property; arithmetic exact).

## 4. Bearing selection

### 4.1 Type and arrangement

| Duty | Candidate | Note |
|---|---|---|
| Light radial + axial, high speed | deep-groove ball | both directions; cheapest; speed leader |
| Heavy radial only | cylindrical roller (NU/NJ) | no axial (NJ takes one direction); stiff |
| Combined, stiff, medium speed | tapered roller or angular-contact pair | one axial direction per bearing; pair them |
| Misalignment | spherical roller | radial; not for precise mesh |
| Pure axial (worm, bevel) | thrust or 4-point contact | separate from radial duty |

One locating bearing per shaft; the others float (see thermal growth). Tapered pairs are adjusted for clearance or preload; a single-row tapered bearing induces an axial load 0.5·Fr/Y that must be included when sizing its mate. Fits per ISO 286-1/-2: interference on a rotating inner ring (e.g. shaft k5/m6, housing H7), per load type (`inferred`, catalogue practice).

### 4.2 Rating life (ISO 281:2007)

- Basic: L10 = (C/P)^p, p = 3 (ball) or 10/3 (roller); in hours L10h = 10⁶·L10/(60·n).
- Modified: Lnm = a1·aISO·L10. a1 from ISO 281:2007 Table 1: 0.64 at 95 % and 0.25 at 99 % (the 0.62/0.21 values are the superseded 1990 edition; mixing editions changes L1 by 19 % at 99 %).
- aISO needs lubrication κ = ν/ν1, contamination ηc, and Pu/P: all `blocked` without speed, viscosity, temperature, and cleanliness.
- Equivalent load: deep-groove ball P = Fr when Fa/Fr ≤ e, else P = 0.56·Fr + Y·Fa; tapered P = 0.4·Fr + Y·Fa when Fa/Fr > e. X, Y, e come from the catalogue (`inferred` until the catalogue tables are read).

### 4.3 Static check (ISO 76:2006)

s0 = C0/P0. The required value is application-set (roughly 1.5–5 from smooth running to high requirements; `inferred`) and `missing` here.

### 4.4 Datasheet anchors

- **SKF 6208** deep-groove ball, 40 × 80 × 18 mm: C = 32.5 kN, C0 = 19 kN, Pu = 0.8 kN, reference speed 18 000 r/min, limiting speed 11 000 r/min (`verified`, SKF product data; distributor datasheets agree). At an assumed P = 5 kN: L10 = (32.5/5)³ = 275 × 10⁶ rev → ≈ 4580 h at 1000 r/min; at 95 % reliability ≈ 2930 h with aISO = 1 assumed. Static at P0 = 8 kN: s0 = 19/8 = 2.4. Arithmetic only; P is assumed, so this neither selects nor rejects 6208.
- **SKF 30208** tapered roller, 40 × 80 × 19.75 mm: C = 75.7 kN, C0 = 67.7 kN, Pu = 7.5 kN, e = 0.37, Y = 1.6 (`inferred`, distributor datasheet for the SKF equivalent; verify against the SKF catalogue). At assumed Fr = 10 kN, Fa = 5 kN: Fa/Fr = 0.5 > e → P = 0.4·10 + 1.6·5 = 12 kN → L10 = (75.7/12)^(10/3) ≈ 464 × 10⁶ rev (≈ 15 500 h at 500 r/min). Axial load dominates the result; the loads are assumed, not a design.

### 4.5 Speed and minimum load

Compare n·dm against the catalogue speed limit, dm = (d+D)/2 (60 mm for 6208 → 660 000 mm/min at 11 000 r/min; `inferred` practice). Lightly loaded ball bearings skid; respect the catalogue minimum load (SKF lists a minimum-load factor k = 0.03 for 6208).

## 5. Lubrication and thermal

- Viscosity grade per ISO 3448 (e.g. VG 220) chosen so κ = ν/ν1 ≥ 1 at operating temperature (AGMA 9005-E02 for gear oils); cleanliness per ISO 4406 (`inferred`).
- Heat: Ploss = P·(1 − η); equilibrium ΔT ≈ Ploss/(h·A), h ≈ 8–15 W/(m²·K) natural convection (`inferred`). ISO/TR 14179-1:2001 gives the thermal rating method. Heat and lubrication usually govern before fatigue.
- Gearbox efficiency feeds both the output torque (Tout = Tin·i·η) and the heat balance: η `inferred` until the layout, lubricant, and seals are fixed.

## 6. What is missing to turn this into a selection

Power or torque; speed and ratio plus gear data (module, tooth counts, αn, β, face width, quality); duty cycle; life target in hours and reliability; static safety requirement; lubricant and operating temperature; shaft geometry and mounting; material and heat treatment; noise and cost limits.

## Sources

- ANSI/AGMA 2001-D04 (R2016) — gear rating factors; SH/SF are application-set (`verified` standard exists; section text not read).
- ISO 6336-1/-2/-3:2019 — international gear rating basis (`verified` standard; minimum safety recommendations are application-set).
- ISO 281:2007, including Table 1 (a1), and ISO 76:2006 (s0) (`verified` formulas as stated; section-level text `blocked`).
- ISO/TR 14179-1:2001; ISO 3448; AGMA 9005-E02; ISO 286-1/-2; DIN 6885-1; ISO 773; ISO 4156 (`verified` standard existence; detailed provisions not read).
- SKF 6208 product data and SKF/distributor 30208 datasheet (`verified` for 6208 values; 30208 `inferred`).

Every load, factor, and material property above is tagged `verified`, `inferred`, or `blocked`; nothing untagged is a design value.

Research only — not for final engineering sign-off. A licensed engineer must review and approve any design based on this research.
