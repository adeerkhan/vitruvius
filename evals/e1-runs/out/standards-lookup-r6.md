# ACI 318 — Reduction Factor for Post-Tensioned Tendons

## Retrieval Summary
- **Standard:** ACI 318, Building Code Requirements for Structural Concrete (ACI CODE-318)
- **Edition / date:** ACI 318-25 (2025), read in full text from a licensed copy in this workspace. The request named no edition. ACI 318-19 (adopted by IBC 2021) was available only as a front-matter preview, so none of its provisions are quoted below. IBC 2024 adopts ACI 318-25. Confirm which edition your project adopts.
- **Section(s):** §21.2.1; Table 21.2.1 rows (a), (b), (c), (d), (h); §21.2.2; Table 21.2.2; §21.2.2.1–§21.2.2.3; §21.2.3 and Table 21.2.3 (contrast — pretensioned only); §21.2.4.1 and §21.2.4.4; §22.2.1.3–§22.2.1.4; §20.3.2.4 and Table 20.3.2.4.1; §20.3.2.5 and Table 20.3.2.5.1; §25.1.2; §25.9.4.5.2; Chapter 2 definitions of "tendon", "tendon, bonded", "tendon, unbonded".
- **Access:** retrieved for ACI 318-25 (licensed local full text); paywalled / preview-only for ACI 318-19.
- **Jurisdiction assumed:** United States, buildings designed under the IBC.

## Provision

### 1. There is no single φ "for the tendon"

ACI 318 assigns φ to the **action being checked**, not to the tendon. §21.2.1 requires:

> "Strength reduction factors ϕ shall be in accordance with Table 21.2.1, except as modified by 21.2.2, 21.2.3, 21.2.4, and 21.2.5." (§21.2.1)

Table 21.2.1, selected rows (ACI 318-25):

| Row | Action | φ | Exceptions |
|---|---|---|---|
| (a) | Moment, axial force, or combined moment and axial force | 0.65 to 0.90 in accordance with §21.2.2 | Near ends of pretensioned members where strands are not fully developed, φ shall be in accordance with §21.2.3. |
| (b) | Shear | 0.75 | Additional requirements in §21.2.4 for structures designed to resist earthquake effects. |
| (c) | Torsion | 0.75 | — |
| (d) | Bearing | 0.65 | — |
| (h) | Post-tensioned anchorage zones | 0.85 | — |

### 2. Moment and axial force: the tendon enters through εty

§21.2.2 requires Table 21.2.2 for moment, axial force, or their combination. The provision specific to prestressing steel is §21.2.2.2:

> "For all prestressed reinforcement, εty shall be taken as 0.002." (§21.2.2.2)

Table 21.2.2 then sets φ from the net tensile strain εt:

| Net tensile strain εt | Classification | φ, spirals (§25.7.3) | φ, other transverse reinforcement |
|---|---|---|---|
| εt ≤ εty | Compression-controlled | 0.75 | 0.65 |
| εty < εt < εty + 0.003 | Transition [1] | 0.75 + 0.15(εt − εty)/(0.003) | 0.65 + 0.25(εt − εty)/(0.003) |
| εt ≥ εty + 0.003 | Tension-controlled | 0.90 | 0.90 |

[1] Table 21.2.2 footnote: "For sections classified as transition, it shall be permitted to use ϕ corresponding to compression-controlled sections."

With εty = 0.002 for prestressed reinforcement, the consequences for a post-tensioned section are:

- **Tension-controlled:** εt ≥ 0.005 → **φ = 0.90**.
- **Transition:** 0.002 < εt < 0.005 → φ = 0.65 + 0.25(εt − 0.002)/0.003 (0.75 + 0.15(εt − 0.002)/0.003 with spirals).
- **Compression-controlled:** εt ≤ 0.002 → φ = 0.65 (0.75 with spirals).

Two qualifications:

- εt is measured **excluding prestress**. R21.2.2: "The net tensile strain εt is the tensile strain calculated in the extreme tension reinforcement at nominal strength, exclusive of strains due to prestress, creep, shrinkage, and temperature."
- §21.2.2.3 (which caps φ for combined axial compression between 0.1fc′Ag and Pn,bal) applies only to **nonprestressed** members, so it does not modify φ for a prestressed member.

### 3. Post-tensioned anchorage zones: φ = 0.85

This is the only φ in ACI 318 that is specific to post-tensioning hardware: Table 21.2.1(h) assigns **φ = 0.85** to post-tensioned anchorage zones. It governs anchorage-zone design under §25.9 (§25.1.2: "Provisions of 25.9 shall apply to anchorage zones for post-tensioned tendons"), not the flexural strength of the tendon.

The basis is given in R21.2.1(h):

> "Laboratory tests of post-tensioned anchorage zones (Breen et al. 1994) indicate a wide range of scatter in the results. This observation is addressed with a ϕ-factor of 0.85 and by limiting the nominal compressive strength of unconfined concrete in the general zone to 0.7λfci′ in 25.9.4.5.2 … Thus, the effective design strength of unconfined concrete is 0.85 × 0.7λfci′ = 0.6λfci′ in the general zone." (R21.2.1(h))

§25.9.4.5.2: "Compressive stress in concrete at nominal strength shall not exceed 0.7λfci′, where λ is defined in 19.2.4."

### 4. The pretensioned-end reduction does not apply

§21.2.3 and Table 21.2.3 reduce φ near the ends of **pretensioned** flexural members where strands are not fully developed. The provision is written for pretensioned members and does not govern post-tensioned tendons.

### 5. Seismic shear modifications

For structures relying on special moment frames, special structural walls, or intermediate precast walls, §21.2.4 modifies φ for shear. This can reach a post-tensioned member in a seismic-force-resisting system:

- §21.2.4.1: φ for shear is **0.60** where the nominal shear strength is less than the shear corresponding to development of the nominal moment strength.
- §21.2.4.4: for beam-column joints of special moment frames and diagonally reinforced coupling beams, φ for shear is **0.85**.
- §21.2.4.2 and §21.2.4.3: diaphragms and foundation elements are capped at the least φ used for the vertical seismic-force-resisting components.

Chapter 18 itself adds no separate φ: §18.2.4.1 says "Strength reduction factors shall be in accordance with Chapter 21."

### 6. Related values that are not φ

These are commonly confused with a "reduction factor" but are stress limits or strength estimates:

- **Unbonded-tendon stress at nominal flexural strength.** §20.3.2.4.1 permits Table 20.3.2.4.1 values (if fse ≥ 0.5fpu): for ℓn/h ≤ 35, the least of fse + 10,000 + fc′/(100ρp), fse + 60,000, and fpy; for ℓn/h > 35, the least of fse + 10,000 + fc′/(300ρp), fse + 30,000, and fpy. This estimates fps; it is not a φ.
- **Permissible tensile stresses.** Table 20.3.2.5.1 limits prestressing steel stress: during stressing, the least of 0.94fpy, 0.80fpu, and the anchorage supplier's maximum jacking force; immediately after force transfer at post-tensioning anchorage devices and couplers, 0.70fpu.
- **Prestress losses.** §20.3.2.6 requires friction, seating, elastic shortening, creep, shrinkage, and relaxation losses to be accounted for when computing fse.

## Obligation level

**shall** — mandatory code requirement. §21.2.1 ("shall be in accordance with Table 21.2.1") and §21.2.2.2 ("shall be taken as 0.002") are mandatory. The R sections are commentary: explanatory only, not part of the enforceable code.

## Applicability check

- **"Tendon" is the assembly, not just the steel.** Chapter 2: "tendon—in post-tensioned members, a tendon is a complete assembly consisting of anchorages, prestressing reinforcement, and sheathing with coating for unbonded applications or ducts filled with grout for bonded applications." The prestressing reinforcement inside the tendon is what "all prestressed reinforcement" in §21.2.2.2 covers.
- **Bonded vs. unbonded makes no difference to φ.** Chapter 21 draws no bonded/unbonded distinction. §22.2.1.3 requires the strain in both bonded and unbonded prestressed reinforcement to include the strain due to effective prestress; §22.2.1.4 assumes proportional strain changes only for bonded prestressed reinforcement. For unbonded tendons, fps comes from §20.3.2.4.
- **Typical post-tensioned beams and slabs are tension-controlled**, so φ = 0.90 governs flexure. Heavily axially compressed prestressed sections can fall into the transition or compression-controlled range.
- **The 0.85 value applies to the anchorage zone**, not to the member's flexural strength.
- **Scope:** ACI 318 governs buildings. Bridges fall under AASHTO LRFD, which uses different resistance factors.

## Conflicts / cross-checks

- **Edition.** ACI 318-19 could not be read here (front matter only: its TOC lists Chapter 21 "Strength Reduction Factors" at p. 391 and §25.9 "Anchorage zones for post-tensioned tendons" at p. 505). ACI's own R21.2.2 notes the tension-controlled limit εty + 0.003 dates from the 2019 Code, so -19 uses the same strain-based framework; but subsection numbers and Table 21.2.1 row letters can differ between editions. Verify the -19 row letter and subsection numbers in your licensed copy.
- **IBC adoption.** IBC 2021 references ACI 318-19; IBC 2024 references ACI 318-25. Match the ACI edition to the IBC edition adopted by your jurisdiction.
- **Load side.** ACI 318 φ values are calibrated to ASCE/SEI 7 load combinations (R21.2.1); match the ASCE 7 edition to the project.
- **Bridges and other concrete standards.** AASHTO LRFD governs bridges; ACI 350 modifies ACI 318 for environmental structures; ACI 349 for nuclear; CSA A23.3 governs in Canada; EN 1992 (Eurocode 2) in Europe. Do not interchange their factors.

## Provenance

- **Source:** ACI CODE-318-25, §21.2.1–§21.2.5, Tables 21.2.1, 21.2.2 and 21.2.3, R21.2.1(h), R21.2.2, §22.2.1.3–§22.2.1.4, §20.3.2.4–§20.3.2.6, Tables 20.3.2.4.1 and 20.3.2.5.1, §25.1.2, §25.9.4.5.2, and Chapter 2 definitions (ACI, 2025).
- **Read from:** `evals/baseline/results/civil-aci-cover/with-vitruvius/sources/aci-code-318-25.txt` (licensed full-text copy in this workspace; Accuris/ACI).
- **Access method:** local full text for ACI 318-25; ACI 318-19 paywalled, with only `evals/baseline/results/civil-aci-cover/with-vitruvius/sources/aci-318-19_preview.txt` (front matter) available.
- **Access date:** 2026-12-20
- **Identifier conversions or assumptions:** No edition was given by the user. I read the edition available in full text, ACI 318-25, and assumed US/IBC jurisdiction. The IBC edition mapping is from the standards-lookup ACI reference card. The transition formulas with εty = 0.002 are arithmetic substitution into Table 21.2.2, not alternative code text.
- **Warnings:** ACI documents are copyrighted and paywalled, and provisions are edition-dependent. Confirm the licence, the edition adopted by your jurisdiction, and the clause/table numbering in your own licensed copy before any design use.

Research-only, not for final engineering sign-off.
