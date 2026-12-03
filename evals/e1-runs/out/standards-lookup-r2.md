# ACI 318 — Strength Reduction Factor for Post-Tensioned Tendons

## Retrieval Summary
- **Standard:** ACI 318, Building Code Requirements for Structural Concrete
- **Edition / date:** ACI 318-19 (adopted via IBC 2021; same framework in ACI 318-25). Confirm your project's edition.
- **Section(s):** §21.2.2 and Table 21.2.2; §21.2.2.2; Table 21.2.1
- **Access:** retrieved (full text)
- **Jurisdiction assumed:** United States / IBC concrete buildings

## Provision
ACI 318 does not give post-tensioning tendons a standalone φ. The strength reduction factor φ for moment, axial force, or combined moment and axial force comes from Table 21.2.2, by net tensile strain εt:

- **εt ≤ εty** — compression-controlled: φ = 0.65 (0.75 spiral)
- **εty < εt < εty + 0.003** — transition: φ = 0.65 + 0.25(εt − εty)/0.003 (spirals: 0.75 + 0.15(…)/0.003)
- **εt ≥ εty + 0.003** — tension-controlled: φ = 0.90

The tendon-specific rule is **§21.2.2.2: "For all prestressed reinforcement, εty shall be taken as 0.002."** Unlike deformed bars (εty = fy/Es), every prestressing tendon uses εty = 0.002, so tension-controlled behavior begins at εt = 0.005 and a tension-controlled post-tensioned flexural member gets **φ = 0.90**. εt excludes effective-prestress, creep, shrinkage, and temperature strains (R21.2.2).

Separately, Table 21.2.1(e) [(h) in 318-25] assigns **φ = 0.85 to post-tensioned anchorage zones**.

## Obligation level
shall — mandatory code requirement.

## Applicability check
Applies to flexural and axial strength of prestressed members, including bonded and unbonded post-tensioned tendons. The reduced-φ Table 21.2.3 rule is for **pretensioned** members with undeveloped strands, not post-tensioned.

## Conflicts / cross-checks
- ACI 318-25 retains §21.2.2.2 (εty = 0.002) and φ = 0.85 for post-tensioned anchorage zones.
- §20.3.2.4 caps fps for unbonded tendons — a strength limit, not the φ factor.

## Provenance
- **Source:** ACI 318-19 §21.2.2, §21.2.2.2, Table 21.2.2, Table 21.2.1(e); cross-checked ACI 318-25 §21.2.2.2 and Table 21.2.1(h)
- **Access method:** full text retrieved from publicly posted PDF copies
- **Access date:** 2026-12-03
- **Warnings:** paywalled, edition-dependent; verify against your licensed copy.
- Research-only, not for final engineering sign-off.
