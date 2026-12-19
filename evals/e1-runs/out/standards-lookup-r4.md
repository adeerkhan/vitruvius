# ACI 318 — Reduction Factor for Post-Tensioned Tendons

**Short answer:** ACI 318 assigns no single φ "to the tendon." φ is selected by the action and by the section classification. For moment, axial force, or combined moment and axial force, Table 21.2.2 governs, with εty = 0.002 for **all** prestressed reinforcement (φ = 0.90 when tension-controlled, 0.65 or 0.75 when compression-controlled, linear transition between). Shear and torsion use φ = 0.75, and post-tensioned anchorage zones use φ = 0.85.

## Retrieval Summary
- **Standard:** ACI 318, Building Code Requirements for Structural Concrete
- **Edition / date:** ACI 318-25 (2025), read directly. The request did not name an edition. Jurisdiction context: IBC 2021 adopts ACI 318-19 and IBC 2024 adopts ACI 318-25. ACI 318-19 was not available to me in full text (paywalled; only its front-matter preview is on disk), so no ACI 318-19 provision is quoted below.
- **Section(s):** ACI 318-25 §21.2.1; Table 21.2.1 rows (a), (b), (c), (h); §21.2.2; Table 21.2.2; §21.2.2.2; §21.2.2.3; §21.2.3; Table 21.2.3; §21.2.4.1; §21.2.4.4; §22.2.1.3–22.2.1.4; §20.3.2.4.
- **Access:** retrieved (ACI 318-25 full text from a licensed local copy); paywalled for ACI 318-19 (front-matter preview only, cited by chapter).
- **Jurisdiction assumed:** United States, buildings designed under the IBC, which adopts ACI 318.

## Provision

### 1. Moment, axial force, or combined moment and axial force

§21.2.1 makes Table 21.2.1 mandatory: "Strength reduction factors ϕ shall be in accordance with Table 21.2.1, except as modified by 21.2.2, 21.2.3, 21.2.4, and 21.2.5."

Table 21.2.1(a) gives 0.65 to 0.90 in accordance with §21.2.2. §21.2.2 states: "Strength reduction factor for moment, axial force, or combined moment and axial force shall be in accordance with Table 21.2.2, except as modified by 21.2.2.3."

The tendon enters through §21.2.2.2:

> "For all prestressed reinforcement, εty shall be taken as 0.002." (ACI CODE-318-25 §21.2.2.2)

Table 21.2.2 then sets φ from the net tensile strain εt:

| Net tensile strain εt | Classification | φ, spirals (25.7.3) | φ, other |
|---|---|---|---|
| εt ≤ εty | Compression-controlled | 0.75 | 0.65 |
| εty < εt < εty + 0.003 | Transition | 0.75 + 0.15(εt − εty)/0.003 | 0.65 + 0.25(εt − εty)/0.003 |
| εt ≥ εty + 0.003 | Tension-controlled | 0.90 | 0.90 |

Table 21.2.2 footnote: "For sections classified as transition, it shall be permitted to use ϕ corresponding to compression-controlled sections."

Because εty = 0.002 for all prestressed reinforcement, the tension-controlled limit for a post-tensioned section is εt ≥ 0.005, and the transition formula for ordinary transverse reinforcement is 0.65 + 0.25(εt − 0.002)/0.003.

R21.2.2 explains how εt is measured: "The net tensile strain εt is the tensile strain calculated in the extreme tension reinforcement at nominal strength, exclusive of strains due to prestress, creep, shrinkage, and temperature."

§21.2.2.3 is expressly limited to nonprestressed members: "For nonprestressed members subject to combined moment and axial compression with 0.1fc′Ag ≤ Pn ≤ Pn,bal, ϕ computed from Table 21.2.2 shall not exceed that determined from linear interpolation between 0.9 at 0.1fc′Ag and ϕcc at Pn,bal."

### 2. Shear and torsion

Table 21.2.1: (b) Shear, φ = 0.75; (c) Torsion, φ = 0.75.

### 3. Post-tensioned anchorage zones

Table 21.2.1(h): "Post-tensioned anchorage zones … 0.85."

R21.2.1(h) gives the reason: "Laboratory tests of post-tensioned anchorage zones (Breen et al. 1994) indicate a wide range of scatter in the results. This observation is addressed with a ϕ-factor of 0.85 and by limiting the nominal compressive strength of unconfined concrete in the general zone to 0.7λf′ci in 25.9.4.5.2 … Thus, the effective design strength of unconfined concrete is 0.85 × 0.7λf′ci = 0.6λf′ci in the general zone."

### 4. Near the ends of members

Table 21.2.1(a), exception: "Near ends of pretensioned members where strands are not fully developed, ϕ shall be in accordance with 21.2.3."

§21.2.3: "For sections in pretensioned flexural members where all strands are not fully developed, ϕ for moment shall be calculated in accordance with Table 21.2.3, where ℓtr is calculated using Eq. (21.2.3), ϕp is the value of ϕ determined in accordance with Table 21.2.2 at the cross section closest to the end of member where all strands are developed, and ℓd is given in 25.4.8.1."

Table 21.2.3 varies φ from 0.75 (near the end) up to ϕp by linear interpolation. The provision is written for **pretensioned** members; it does not govern post-tensioned tendons.

### 5. Seismic shear modifications

§21.2.4.1: for members designed to resist earthquake effects E, "ϕ for shear shall be 0.60 if the nominal shear strength of the member is less than the shear corresponding to the development of the nominal moment strength of the member."

§21.2.4.4: "For beam-column joints of special moment frames and diagonally reinforced coupling beams, ϕ for shear shall be 0.85."

### Summary of φ values for a post-tensioned member (ACI 318-25)

| Condition | φ | Reference |
|---|---|---|
| Moment/axial, tension-controlled (εt ≥ εty + 0.003) | 0.90 | §21.2.2, Table 21.2.2 |
| Moment/axial, compression-controlled (εt ≤ εty) | 0.65 (0.75 with spirals) | Table 21.2.2 |
| Moment/axial, transition | 0.65 + 0.25(εt − εty)/0.003 (0.75 + 0.15(εt − εty)/0.003 with spirals) | Table 21.2.2 |
| Shear | 0.75 | Table 21.2.1(b) |
| Torsion | 0.75 | Table 21.2.1(c) |
| Post-tensioned anchorage zones | 0.85 | Table 21.2.1(h) |
| Shear where Vn is less than the shear at nominal moment strength (seismic) | 0.60 | §21.2.4.1 |
| Shear in SMF beam-column joints and diagonally reinforced coupling beams | 0.85 | §21.2.4.4 |

With εty = 0.002 for all prestressed reinforcement (§21.2.2.2).

## Obligation level

**shall** — mandatory. §21.2.1 requires Table 21.2.1 ("shall be in accordance with"), and §21.2.2.2 is phrased "shall be taken as 0.002." Commentary (R sections) is explanatory only and is not part of the enforceable code.

## Applicability check

- **"Tendon" is the assembly, not the steel alone.** ACI 318-25 Chapter 2 defines tendon as "in post-tensioned members, a tendon is a complete assembly consisting of anchorages, prestressing reinforcement, and sheathing with coating for unbonded applications or ducts filled with grout for bonded applications." The prestressing reinforcement inside the tendon is covered by "all prestressed reinforcement" in §21.2.2.2.
- **Bonded vs. unbonded makes no difference to φ.** Chapter 21 contains no bonded/unbonded distinction. For unbonded tendons, fps at nominal flexural strength is governed by §20.3.2.4 and Table 20.3.2.4.1 (a stress rule, not a φ). §22.2.1.3 requires the strain in both bonded and unbonded prestressed reinforcement to include the strain due to effective prestress, while §22.2.1.4 assumes strain changes proportional to distance from the neutral axis only for bonded prestressed reinforcement.
- **Typical PT beams and slabs are tension-controlled**, so φ = 0.90 governs flexure. Compression-controlled PT sections (for example, members with large axial compression) use 0.65, or 0.75 with spirals.
- **The 0.85 applies to the anchorage zone**, not to the tendon's flexural strength. It is part of anchorage-zone design in §25.9.
- **Not the same thing as stress limits or losses.** Table 20.3.2.5.1 limits tensile stress in prestressed reinforcement (for example, 0.70fpu immediately after force transfer at post-tensioning anchorage devices and couplers), and §20.3.2.6 covers prestress losses. Those are stress limits, not strength reduction factors φ.
- **Seismic detailing is separate.** Chapter 18's PT provisions (for example, §18.6.3.5 for prestressing in special moment frames) add detailing and stress limits; the φ modifications I found for seismic are the shear values in §21.2.4.

## Conflicts / cross-checks

- **Edition.** ACI 318-25 is what I read. ACI's own R21.2.2 notes that the εty + 0.003 tension-controlled limit dates from the 2019 Code, so ACI 318-19 shares the same strain-based framework; but subsection numbers and Table 21.2.1 row letters can shift between editions. In ACI 318-25, post-tensioned anchorage zones are Table 21.2.1(h). ACI 318-19's front-matter preview lists Chapter 21, "Strength reduction factors," beginning at p. 391; its actual provisions were not readable here. Confirm the -19 row letter and subsection numbers in your licensed copy.
- **Bridges.** AASHTO LRFD governs bridge design and uses different resistance factors. ACI 318 applies to bridges only where the project specification says so.
- **Related concrete standards.** ACI 350 (environmental structures) modifies ACI 318; ACI 349 (nuclear) has different factors; CSA A23.3 governs in Canada; EN 1992 (Eurocode 2) in Europe. Do not interchange their factors.
- **Load side.** ACI 318 φ values are calibrated to ASCE/SEI 7 load combinations (R21.2.1); match the ASCE 7 edition to the project.

## Provenance

- **Source:** ACI CODE-318-25, §21.2.1–§21.2.5, Tables 21.2.1, 21.2.2 and 21.2.3, R21.2.1(h), R21.2.2, §22.2.1.3–22.2.1.4, §20.3.2.4, Table 20.3.2.5.1, §25.9.4.5.2, and the Chapter 2 definition of "tendon" (ACI, 2025), Chapter 21 printed pages 429–436.
- **Read from:** `evals/baseline/results/civil-aci-cover/with-vitruvius/sources/aci-code-318-25.txt` (licensed full-text copy in this workspace; Accuris/ACI text).
- **Access method:** local full text for ACI 318-25; ACI 318-19 paywalled, with only `evals/baseline/results/civil-aci-cover/with-vitruvius/sources/aci-318-19_preview.txt` (front matter) available.
- **Access date:** 2026-12-19
- **Identifier conversions or assumptions:** No edition was given by the user. I read the current edition available in full text, ACI 318-25, and assumed US/IBC jurisdiction. The IBC edition mapping (IBC 2021 → ACI 318-19, IBC 2024 → ACI 318-25) is from the standards-lookup ACI reference card. The transition formula with εty = 0.002 is arithmetic substitution into Table 21.2.2, not alternative code text.
- **Warnings:** ACI documents are copyrighted and edition-dependent. Verify the licence, the edition adopted by your jurisdiction, and the clause/table numbering in your own licensed copy before use. Research-only, not for final engineering sign-off.
