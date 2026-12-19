# Bearing Selection and Power Transmission for a Gearbox

**Status: method brief and decision logic, not a selection.** You have not supplied power or torque, speed, ratio, gear geometry, duty cycle, life target, reliability, lubricant, operating temperature, shaft dimensions, material or heat treatment. Nothing below is a design result; the two datasheet anchors are arithmetic demonstrations with assumed loads. Send the missing inputs (Section 8) and the selection can be closed.

**Design basis and design factor: `missing`.** Governing standards:

| Item | Governing basis | Design factor |
|---|---|---|
| Gear pitting / bending | ANSI/AGMA 2001-D04 (R2016) or ISO 6336-1/-2/-3:2019 | SH, SF: `missing` |
| Bearing life | ISO 281:2007 | Life hours + reliability: `missing` |
| Bearing static | ISO 76:2006 | s0: `missing` |
| Shaft fatigue | Application criterion (Goodman/Soderberg etc.) | Fatigue factor: `missing` |
| Key / spline | DIN 6885-1 / ISO 773; ISO 4156 or ANSI B92.1 | Allowable pressure: `missing` |
| Thermal | ISO/TR 14179-1:2001 | Oil and ambient temperature: `missing` |
| Fits | ISO 286-1/-2 | Application-set |
| Lubrication | ANSI/AGMA 9005-F16; ISO 3448; ISO 4406 | `missing` |

Neither gear standard fixes your safety factor for you. AGMA 2001-D04 clause 11 says a minimum safety factor is "normally established for the designer by specific agreement between manufacturer and purchaser" (`verified`, standard text). ISO 6336-1:2019, 4.1.11 likewise leaves minimum safety factors to the designer and customer (`inferred` from publisher summaries; full text not read). **I will not invent SH, SF, s0 or a shaft factor: those are your requirements, set by consequences of failure, load certainty and service experience.**

Units are SI throughout (N, kN, N·m, mm, r/min, h). Every value carries a unit.

---

## 1. Load path: what determines what

```
motor -> coupling -> input shaft -> mesh 1 -> intermediate shaft -> mesh 2
      -> output shaft -> coupling -> driven machine
```

The chain of consequence is:

1. The **gear mesh rating** sets the torque and the tooth forces (Ft, Fr, Fa).
2. Tooth forces set **shaft bending** and torsion.
3. Shaft geometry and gear forces set **bearing reactions**.
4. Reactions, speed, life target and reliability set **bearing size**.
5. Size sets **fits, internal clearance, lubrication, heat** and **cost**.

So a bearing cannot be selected before the mesh and the shaft layout are defined. A bearing number copied from a similar gearbox is a starting point, not a selection.

---

## 2. Gear mesh: the load source

### 2.1 Kinematics and forces

For input power P (kW) at speed n (r/min):

- Torque: T = 9550 · P / n  (N·m)  [unit identity]
- Tangential tooth load: Ft = 2000 · T / d  (N, N·m, mm)  [unit identity, d = pitch diameter]
- Helical radial load: Fr = Ft · tan αn / cos β
- Helical axial load: Fa = Ft · tan β
- Spur gears (β = 0): Fr = Ft · tan α, Fa = 0
- Ratio: i = z2/z1 = d2/d1; output torque T2 = T1 · i · η_mesh

For a helical mesh, the axial force acts at the pitch radius and therefore adds a **couple M = Fa · d/2** to the shaft, which appears as opposite radial reactions at the two bearings. This is a common omission: the axial force is not just an axial load on the locating bearing; it also bends the shaft.

### 2.2 Gear rating basis

- **AGMA 2001-D04** (metric edition 2101-D04): pitting contact stress σc with Ko, Kv, Ks, Km, Cf, I, ZN, CH, KT, KR; bending stress σt with Ko, Kv, Ks, Km, KB, J, YN, KT, KR. Compare with allowable contact/bending stress numbers from clause 16 and the safety factors SH, SF from clause 11.
- **ISO 6336**: σH in Part 2 with KA, KV, KHβ, KHα, ZH, ZE, Zε, Zβ; σF in Part 3 with KFβ, KFα, YF, YS, Yβ; material strengths from Part 5. Compare with SHmin, SFmin.
- **Do not mix the two systems.** Their factors are defined differently and their numerical ratings differ. Pin one basis and its edition in the calculation report.

### 2.3 Worked load chain (assumed inputs, arithmetic only)

Assume 15 kW at 1500 r/min, pinion pitch diameter 60 mm, αn = 20°, β = 15°, ratio i = 4, mesh efficiency η = 0.97:

- T = 9550 · 15 / 1500 = **95.5 N·m**
- Ft = 2000 · 95.5 / 60 = **3183 N**
- Fr = 3183 · tan 20° / cos 15° = **≈ 1200 N**
- Fa = 3183 · tan 15° = **≈ 853 N**
- T_out = 95.5 · 4 · 0.97 = **≈ 371 N·m** at 375 r/min

These are `inferred` inputs, not your gearbox. They exist to show the chain; change any input and the numbers change.

### 2.4 Gear type, in one line each

- **Helical**: quiet, high load capacity, produces axial thrust, so the bearing arrangement must take it.
- **Spur**: simplest, no thrust, noisier at speed.
- **Bevel**: right-angle drive, heavy thrust, sensitive to preload and mounting distance.
- **Planetary**: high ratio in a small envelope, multiple meshes, load sharing and carrier stiffness become the bearing problems.

---

## 3. Shafts, keys, splines, couplings

### 3.1 Shaft stress and fatigue

- Torsion: τ = 16T/(πd³) for a solid round shaft.
- Bending: σb = 32M/(πd³).
- Combined: σ′ = √(σb² + 3τ²) (von Mises).
- Example, arithmetic only: d = 30 mm, T = 95.5 N·m → τ = 18.0 MPa; M = 200 N·m → σb = 75.4 MPa; σ′ = 81.6 MPa. Torque alone is modest; bending and the keyway/shoulder stress concentration usually govern.
- Fatigue check with a named criterion and stated factor (Goodman, Soderberg, ASME shaft), including Kf at shoulders and keyways, surface finish, size and reliability.

**Material must be a named grade plus specification**, for example 4140 per ASTM A29, or a case-hardening gear steel such as 20MnCr5 (DIN 1.7131) at an ISO 6336-5 quality grade. Properties are `blocked` until heat treatment, core hardness and quality grade are stated.

### 3.2 Deflection, slope, critical speed

- Check deflection and slope at the gear mesh and at the bearings. Typical practice limits are of order 0.001 rad at bearings and 0.0005 rad at the mesh (`inferred`, practice values; application-set).
- First critical speed, single-mass estimate: n_cr ≈ 946 / √δ_mm  (r/min, δ in mm). Keep the operating speed away from it with a stated margin (often ≥ 20–25 %, `inferred`).

### 3.3 Keys, splines, couplings

- Parallel keys, DIN 6885-1 / ISO 773: shear τ = 2T/(d·b·L); bearing p = 4T/(d·h·L). Example: d = 30 mm, 8 × 7 mm key, L = 30 mm, T = 95.5 N·m → τ = 26.5 MPa, p = 60.6 MPa. Allowable values are application-set and `missing`.
- Splines: ISO 4156 (metric involute) or ANSI B92.1 (inch).
- Couplings: select on continuous torque with a service factor, peak torque, misalignment, speed, balance and axial growth. A flexible coupling that cannot tolerate thermal growth pushes the load into the bearings.
- **Thermal growth** decides the locate/float arrangement: ΔL = α · L · ΔT. Steel α ≈ 12 × 10⁻⁶/K, so a 300 mm shaft at ΔT = 60 K grows ≈ 0.22 mm (`inferred` property; arithmetic exact). If both bearings are axially located, that growth becomes a thrust load.

---

## 4. Bearing selection

### 4.1 Type and arrangement

| Duty | First candidate | Note |
|---|---|---|
| Light radial + some axial, high speed, low cost | deep-groove ball (6xx) | Takes axial load both directions within its limit; speed leader |
| Heavy radial, no axial (float end) | cylindrical roller (NU/NJ) | NU floats, NJ takes one axial direction; high radial stiffness |
| Combined radial + axial, stiff, medium speed | tapered roller pair | One axial direction per bearing; induced axial load 0.5·Fr/Y; adjusted clearance/preload |
| Combined, precise, high speed | angular-contact ball pair | Preload gives stiffness; heat and speed limits |
| Misalignment, heavy radial | spherical roller | Not for precise mesh location; limited axial |
| Pure axial (worm, bevel) | thrust or 4-point contact | Separate from radial duty |

Arrangement rules:

- **One locating bearing per shaft**, the others float. Never locate the same shaft axially at both ends.
- A floating bearing can be a cylindrical roller (NU) or a bearing with a loose housing fit.
- Tapered and angular-contact pairs must be adjusted for clearance or preload. Preload raises stiffness but also friction and heat.
- For a single-row tapered bearing under radial load, the induced axial load is Fa,ind = 0.5 · Fr / Y (`verified`, SKF catalogue). It must be included in the axial equilibrium of the pair.

### 4.2 Rating life (ISO 281:2007)

- Basic: L10 = (C/P)^p × 10⁶ rev, p = 3 (ball) or 10/3 (roller).
- In hours: L10h = L10 × 10⁶ / (60n).
- Modified: Lnm = a1 · aISO · L10.

Reliability factor a1 per ISO 281:2007 Table 1: 90 % → 1.00, 95 % → 0.64, 96 % → 0.55, 97 % → 0.47, 98 % → 0.37, 99 % → 0.25, 99.9 % → 0.093, 99.95 % → 0.077. The old 1990 values (0.62, 0.53, 0.44, 0.33, 0.21) still appear in older catalogues and are superseded; at 99 % reliability the difference is 19 % of predicted life. Always quote a life in hours **with its reliability**, not just "L10".

aISO requires: viscosity ratio κ = ν/ν1 (actual viscosity at operating temperature over rated viscosity from speed and dm), contamination factor ηc (tied to ISO 4406 cleanliness), and the fatigue-limit ratio Pu/P. All three are `blocked` without speed, temperature, lubricant and cleanliness. SKF's aSKF is the SKF implementation of the same ISO 281 concept; if you use SKF's charts, say so and do not mix it with another maker's aISO.

Equivalent dynamic load:

- Deep-groove ball: P = Fr when Fa/Fr ≤ e; otherwise P = 0.56·Fr + Y·Fa, with e and Y from the catalogue table indexed by f0·Fa/C0 and clearance (`verified` formula, SKF).
- Tapered roller: P = Fr when Fa/Fr ≤ e; otherwise P = 0.4·Fr + Y·Fa (`verified`, SKF).

For variable duty, use a weighted equivalent speed and load: n_m = Σ n_i q_i; P_m = [Σ (P_i^p · n_i · q_i) / n_m]^(1/p).

### 4.3 Static check (ISO 76:2006)

- s0 = C0 / P0.
- Deep-groove ball: P0 = 0.6·Fr + 0.5·Fa, not less than Fr (`verified`, SKF).
- Tapered roller: P0 = 0.5·Fr + Y0·Fa, not less than Fr (`verified`, SKF).
- ISO 76:2006 clause 9 guideline minimum s0: ball bearings 1 (normal running), 2 (quiet running), 1.5 (shock loads); roller bearings 1.5 (normal), 3 (quiet), 3 (shock); thrust spherical roller 4. Your application sets the final value: `missing`.

### 4.4 Speed, minimum load, fits, clearance

- **Speed:** compare the operating speed with the catalogue reference and limiting speeds. As an index, n·dm below 10 000 is low speed, above ~500 000 (dm ≤ 200 mm) is high speed (`verified`, SKF guidance). Seals and shields derate heavily: SKF 6208 is rated 11 000 r/min open, 9 000 with 2Z shields and 5 600 with 2RS1 seals (`verified`).
- **Minimum load:** Frm = kr · (ν·n/1000)^(2/3) · (dm/100)² (kN, mm²/s, r/min, mm) (`verified`, SKF). For 6208, kr = 0.025; at ν = 100 mm²/s and 1000 r/min, Frm ≈ 0.19 kN. Lightly loaded, fast bearings skid and smear; the load must exceed this.
- **Fits:** rotating inner ring under normal-to-heavy load, solid steel shaft: ball bearings 18–100 mm → k5; roller bearings → m5/n5/n6 by size (`verified` catalogue recommendation). Stationary outer ring: H7 where axial float is intended, J7 for light-to-normal load with displacement desirable, K7 for normal-to-heavy load without displacement. The load magnitude classes are roughly P ≤ 0.05C light, 0.05–0.1C normal, > 0.1C heavy (`inferred` from catalogue guidance).
- **Operating clearance:** an interference fit reduces internal clearance, and a hot shaft or hot housing changes it again. Choose CN/C3 on the calculated operating clearance, not on habit; too little clearance raises heat and can seize, too much ruins running accuracy and load distribution.

### 4.5 Datasheet anchors (values verified, loads assumed)

**SKF 6208, deep-groove ball, 40 × 80 × 18 mm** (`verified`, skf.com): C = 32.5 kN, C0 = 19 kN, Pu = 0.8 kN, reference speed 18 000 r/min, limiting speed 11 000 r/min, kr = 0.025, f0 = 13.8.

- At an assumed P = 5 kN: L10 = (32.5/5)³ = 275 × 10⁶ rev → 4 580 h at 1000 r/min. At 95 % reliability with aISO = 1: ≈ 2 930 h.
- Static at an assumed P0 = 8 kN: s0 = 19/8 = 2.4.
- Axial-load sensitivity: with Fr = 2 kN and Fa = 1 kN, f0·Fa/C0 = 0.73 → e ≈ 0.26, Y ≈ 1.69 → P = 0.56·2 + 1.69·1 ≈ 2.8 kN, i.e. the axial load raises P by about 40 % over Fr alone.
- These loads are assumed, so this neither selects nor rejects 6208.

**SKF 30208, tapered roller, 40 × 80 × 19.75 mm** (`verified`, skf.com): C = 75.8 kN, C0 = 68 kN, Pu = 7.65 kN, e = 0.37, Y = 1.6, Y0 = 0.9, reference speed 7 000 r/min, limiting speed 8 500 r/min.

- At assumed Fr = 10 kN, Fa = 5 kN: Fa/Fr = 0.5 > e → P = 0.4·10 + 1.6·5 = 12 kN → L10 = (75.8/12)^(10/3) ≈ 466 × 10⁶ rev → ≈ 15 500 h at 500 r/min.
- Static: P0 = 0.5·10 + 0.9·5 = 9.5 kN → s0 = 68/9.5 ≈ 7.2.
- Induced axial load: 0.5·10/1.6 ≈ 3.1 kN, which must be in the pair equilibrium before the external axial load is added.

Again, assumed loads: arithmetic demonstration only.

### 4.6 What usually governs in a real gearbox

Fatigue rarely governs alone. Check, in this order:

1. Misalignment and shaft slope (mesh and bearings).
2. Lubrication (κ) and contamination (ηc).
3. Fits, operating clearance, thermal gradient.
4. Minimum load, speed limit, cage and grease life.
5. Static safety under peak torque.
6. Only then Lnm and the dynamic size choice.

A bearing that passes L10 can still fail in a few hundred hours from any of items 1–4. The selection record should show all of them, not only C/P.

---

## 5. Lubrication, thermal, efficiency

- Choose an oil viscosity grade per ISO 3448 so that κ = ν/ν1 ≥ 1 at operating temperature (κ ≈ 2–4 is a common target; above 4 gains little and adds churning). Gear oil performance per ANSI/AGMA 9005-F16 (current edition; reaffirmed 2026). Cleanliness per ISO 4406; the target class is application-set (`inferred`).
- Heat: Ploss = P · (1 − η); steady rise ΔT ≈ Ploss/(h · A), with h ≈ 8–15 W/(m²·K) for natural convection and higher when forced (`inferred`). Example, assumed: 15 kW at η = 0.97 → 450 W; A = 1.5 m², h = 10 W/(m²·K) → ΔT ≈ 30 K. The thermal rating method is ISO/TR 14179-1:2001.
- Check sump temperature against the oil and seal limits, and check start-up viscosity at low ambient.
- Seals: radial lip seals per ISO 6194 for oil retention and dirt exclusion; labyrinth or non-contact seals for high speed and high temperature. Seal friction adds heat and must be in the efficiency and thermal balance, and a lip seal must never run dry.
- Efficiency: a helical mesh is roughly 0.97–0.98, each bearing ≈ 0.99, seals ≈ 0.99; the gearbox total is `inferred` until the layout is fixed. Efficiency feeds both output torque (Tout = Tin · i · η) and the heat balance.

---

## 6. Selection procedure (run this when the data arrive)

1. Fix requirements: power, speed, ratio, duty cycle, life hours and reliability, peak torque, environment, orientation, noise, cost.
2. Rate the mesh (AGMA or ISO) → torque and Ft, Fr, Fa, SH, SF.
3. Lay out the shafts → bearing reactions including the Fa·d/2 couple.
4. Size shafts, keys and couplings → deflection, slope, critical speed.
5. Choose the bearing arrangement (locate/float, type, preload).
6. Compute P, Lnm, s0, speed, minimum load.
7. Choose fits, operating clearance, lubricant and cleanliness.
8. Close the thermal balance and the seals.
9. Review the failure modes, tolerances, manufacturability and cost.
10. Release the drawing only after an independent check and a licensed engineer's approval.

---

## 7. Quick decision summary

- If the gearbox is **helical**, expect axial thrust: use one locating bearing pair (tapered or angular contact) and a floating bearing, or a cylindrical roller float end.
- If the gearbox is **spur**, a deep-groove ball at each end is often enough for light duty; use a cylindrical roller on the heavy radial shaft.
- If the shaft is **overhung** (belt, chain, coupling load), the bearing span and the overhung force govern the reaction, not the gear force alone.
- If the speed is **high** (n·dm > 500 000), minimum load, cage design, lubrication and heat become the first-order checks.
- If the load is **heavy** (P > 0.1C), the fit gets tighter (k5/m5/n5) and the static check becomes mandatory.

---

## 8. What is missing to turn this into a selection

Power or torque; speed and ratio; gear data (module, tooth counts, αn, β, face width, quality grade); duty cycle and peak torque; life target in hours **and** reliability; static safety requirement; lubricant, cleanliness and operating temperature; shaft geometry, bearing span, overhung loads; material and heat treatment; noise and cost limits.

With those, the deliverable becomes a bearing table (designation, C, C0, Pu, speed limits, P, Lnm, s0, fit, clearance, lubricant) plus a shaft and key check.

---

## 9. What I did not find / limits of this brief

- No gear geometry, loads, material, lubricant or shaft data were supplied, so no number here is a design result.
- Full texts of ISO 281:2007, ISO 6336, ISO 76 and ISO/TR 14179-1 are paywalled; their existence and key provisions were verified from previews, publisher pages and manufacturer reproductions. Where a clause-level statement depends on the full text, it is marked `inferred` or `blocked`, not `verified`.
- The two datasheet anchors are SKF products. Other manufacturers' values differ; use the actual catalogue for the bearing you buy.
- The AGMA/ISO gear ratings give different answers by construction; this brief does not decide which one your contract requires.
- Impact vs evidence: the biggest impacts on bearing life (contamination, lubrication, misalignment, fits) have the least data here, which is why they are listed as checks rather than numbers.

---

## Sources

| Source | Used for | Status |
|---|---|---|
| SKF 6208 product data, skf.com | C, C0, Pu, speeds, kr, f0 | `verified` |
| SKF 30208 product data, skf.com | C, C0, Pu, e, Y, Y0, speeds | `verified` |
| SKF catalogue: minimum load, fits, static safety guidance | Formulas, fit classes, s0 guidance | `verified` |
| ISO 281:2007 (preview; a1 reproductions from published catalogues) | L10, Lnm, a1 values | Standard `verified`; a1 values `verified` against reproductions; full text `blocked` |
| ISO 76:2006 clause 9 and Tables 4–5 (preview) | s0 = C0/P0, guideline values | `verified` |
| ANSI/AGMA 2001-D04 clause 11 (public standard PDF) | SH/SF set by agreement | `verified` |
| ISO 6336-1:2019 4.1.11, ISO 6336-2:2019 clause 4 (publisher summaries) | Safety factors left to agreement | `inferred` |
| ISO/TR 14179-1:2001 | Thermal rating method | Standard exists; not read → `blocked` |
| ANSI/AGMA 9005-F16 | Gear lubricant selection | Standard exists; details not read → `blocked` |
| ISO 3448, ISO 286-1/-2, DIN 6885-1, ISO 773, ISO 4156, ANSI B92.1 | Viscosity grades, fits, keys, splines | Standard existence `verified`; detailed provisions not read → `inferred`/`blocked` |

**Research only, not for final engineering sign-off.** These are selection methods and arithmetic demonstrations, not a released design. A licensed engineer must review and approve any gearbox design based on this research.
