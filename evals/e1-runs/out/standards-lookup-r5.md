# ACI 318 — Reduction Factor for Post-Tensioned Tendons

## Retrieval Summary
- **Standard:** ACI 318, Building Code Requirements for Structural Concrete
- **Edition / date:** ACI 318-19 (assumed; referenced by IBC 2021). Confirm if your project uses ACI 318-25 (IBC 2024) or a state amendment.
- **Section(s):** §21.2.1; §21.2.2 and Table 21.2.2; §21.2.2.2; Table 21.2.1; §21.2.3 and Table 21.2.3 (contrast); §20.3.2.4.1 (cross-check); §25.9 (anchorage zones)
- **Access:** preview-only / paywalled (cited) — public excerpts and ACI's published significant-changes summary consulted; the full code was not retrieved in this run
- **Jurisdiction assumed:** United States / IBC concrete buildings

## Provision
ACI 318 does not assign a single standalone "reduction factor" to a post-tensioned tendon. It uses the strength reduction factor φ, selected by the action being checked:

**1. Flexure, axial force, or combined moment and axial force.** Section 21.2.1 requires φ in accordance with Table 21.2.1, except as modified by §21.2.2, which points to Table 21.2.2. There, φ depends on net tensile strain εt:
- εt ≤ εty (compression-controlled): φ = 0.65; φ = 0.75 for spiral reinforcement.
- εty < εt < εty + 0.003 (transition): φ = 0.65 + 0.25(εt − εty)/0.003; for spirals, φ = 0.75 + 0.15(εt − εty)/0.003.
- εt ≥ εty + 0.003 (tension-controlled): φ = 0.90.

For tendons, §21.2.2.2 states: "For all prestressed reinforcement, εty shall be taken as 0.002." Tension-controlled behavior for a post-tensioned section therefore begins at εt = 0.005, and a tension-controlled post-tensioned flexural member uses φ = 0.90. Commentary R21.2.2 notes that εt excludes strains due to effective prestress, creep, shrinkage, and temperature change.

**2. Post-tensioned anchorage zones.** Table 21.2.1 includes a row for post-tensioned anchorage zones with φ = 0.85. This is the only φ in ACI 318 specific to post-tensioning hardware; it governs design of the anchorage zone (§25.9), not the flexural strength of the tendon.

**3. Sections near the ends of pretensioned members.** Section 21.2.3 and Table 21.2.3 reduce φ near member ends for pretensioned members with undeveloped strands. This does not apply to post-tensioned tendons.

**4. Not a φ: unbonded-tendon stress limits.** For unbonded post-tensioned tendons, the stress at nominal flexural strength, fps, is computed per §20.3.2.4.1, with limits tied to fpy and fse in that section. These are stress limits, not strength reduction factors, and should not be conflated with φ.

## Obligation level
shall — mandatory code requirement (the R21.2.2 commentary is informative only).

## Applicability check
- Applies to post-tensioned members, bonded or unbonded. In flexure the tendon does not receive its own φ; the section does, based on εt determined per §21.2.2 (using fps per §20.3.2.4 for unbonded tendons).
- Typical post-tensioned slabs and beams designed as tension-controlled use φ = 0.90.
- The φ = 0.85 value applies to the anchorage zone, not to the whole member.
- ACI 318 governs buildings; bridges fall under AASHTO LRFD, which uses different resistance factors.

## Conflicts / cross-checks
- ACI 318-25: clause numbers and table row letters can change between editions. Re-verify §21.2.2.2 and the post-tensioned anchorage zone row in the edition your project adopts; do not carry the -19 row letter over.
- AASHTO LRFD: different resistance factors for bridge work.
- IBC: the adopted IBC edition confirms which ACI 318 edition governs (IBC 2021 → ACI 318-19; IBC 2024 → ACI 318-25).

## Provenance
- **Source:** ACI 318-19, §21.2.1–§21.2.3, Tables 21.2.1–21.2.3, §20.3.2.4.1, §25.9; §21.2.2.2 text quoted from ACI's published ACI 318-19 significant-changes summary.
- **Access method:** paywalled; public excerpts/preview only, cross-checked across several public sources. Full text not retrieved in this run.
- **Access date:** 2026-12-20
- **Identifier conversions:** none; φ is dimensionless and psi/MPa values are not converted here.
- **Warnings:** ACI documents are copyrighted and paywalled; clause numbers, table row letters, and values differ between editions. Confirm every value against your licensed copy before design use.

Research-only, not for final engineering sign-off.
