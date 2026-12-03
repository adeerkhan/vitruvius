# ACI 318 — Reduction Factor for Post-Tensioned Tendons

## Retrieval Summary
- **Standard:** ACI 318, Building Code Requirements for Structural Concrete
- **Edition / date:** ACI 318-19 (assumed; IBC 2021 adoption). Cross-checked against ACI 318-25.
- **Section(s):** §21.2.2, §21.2.2.2, Table 21.2.2, Table 21.2.1, §21.2.3
- **Access:** retrieved (full text)
- **Jurisdiction assumed:** United States / IBC concrete buildings

## Provision
ACI 318 assigns no single, tendon-specific φ to post-tensioned tendons. φ is selected by action and section; the tendon enters through the prestressed-reinforcement strain limit.

**Flexure, axial force, or combined moment and axial force.** Table 21.2.2 sets φ from net tensile strain εt. For all prestressed reinforcement, §21.2.2.2 fixes εty = 0.002 (not fy/Es):
- εt ≤ 0.002 — compression-controlled: φ = 0.65 (0.75 with spirals)
- 0.002 < εt < 0.005 — transition: linear; 0.65 + 0.25(εt − 0.002)/0.003 (spirals: 0.75 + 0.15(…)/0.003)
- εt ≥ 0.005 — tension-controlled: φ = 0.90

εt excludes strains from effective prestress, creep, shrinkage, and temperature (R21.2.2). A tension-controlled post-tensioned flexural member therefore uses φ = 0.90.

**Anchorage zones.** Table 21.2.1 row (e) in ACI 318-19 — row (h) in ACI 318-25 — assigns φ = 0.85 to post-tensioned anchorage zones.

**Near member ends.** The reduced φ of §21.2.3 and Table 21.2.3 applies only to pretensioned flexural members with undeveloped strands; it does not apply to post-tensioned tendons.

## Obligation level
shall — mandatory code requirement.

## Applicability check
Bonded and unbonded post-tensioned members both use Table 21.2.2. Section 20.3.2.4's cap on fps for unbonded tendons is a separate stress limit, not a φ factor.

## Conflicts / cross-checks
ACI 318-25 retains εty = 0.002 and φ = 0.85 for post-tensioned anchorage zones. Its new §21.2.2.3 φ cap applies to nonprestressed members only.

## Provenance
- **Source:** ACI 318-19 §21.2.2.2, §21.2.3, Tables 21.2.1 and 21.2.2; cross-checked ACI 318-25 §21.2.2.2 and Table 21.2.1(h)
- **Access method:** full text retrieved (ACI 318-19 PDF; ACI 318-25 text)
- **Access date:** 2026-12-03
- **Warnings:** ACI 318 is paywalled and edition-dependent; verify against your licensed copy.

Research-only, not for final engineering sign-off.
