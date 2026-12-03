# Eurocode vs AISC — "this connection"

**No connection detail was provided.** You named no joint type, drawing, member sizes, fasteners, or loads, so any joint-specific comparison would have to invent the connection. Below is the code-level framing; clause-level resistance checks need that detail.

**Editions matter — the two systems are not interchangeable:**
- **US:** AISC 360-22, referenced by IBC 2024 (AISC 360-16 under IBC 2021), plus RCSC for bolt installation and AWS D1.1 for welding.
- **EU/UK:** EN 1993-1-8:2024 is published, but first-generation EN 1993-1-8:2005 with its National Annex remains the applicable UK standard until 30 March 2028. National Annex NDPs (including γM2) are mandatory.

| Topic | AISC 360 (Ch. J) | EN 1993-1-8 |
|---|---|---|
| Safety format | LRFD φRn ≥ Ru, or ASD Rn/Ω ≥ Ra (Ch. B) | Rk/γM ≥ Ed; γM0, γM1, γM2 |
| Layout | J1 general, J2 welds, J3 bolts/threaded parts, J4 affected elements, J5 fillers, J6 splices, J7 bearing, J8 column bases, J9 anchor rods, J10 concentrated forces; Ch. K for HSS | 2005: §3 bolts/rivets/pins, §4 welds, §5 analysis and classification, §6 H/I joints, §7 hollow sections. 2024 renumbers these and gives hollow-section joints Clause 9 |
| Joint modelling | J1 requires the connection to support the analysis assumptions; no stiffness classification | §5.2 classifies nominally pinned, semi-rigid, or rigid by rotational stiffness Sj |
| Bolts | §J3: bearing vs slip-critical, pretension, spacing/edge distance, combined shear and tension | §3.4 categories A–E; Table 3.3 spacing/edge distances; §3.6 fastener resistance |
| Welds | §J2: effective throat and weld strength; AWS D1.1 for qualification | §4: fillet and groove weld resistance, including the directional method |

These rows are read from the code clauses, not from secondary summaries.

**One question:** what is the connection — joint type, member sizes, bolt/weld callout, loads, and governing editions plus National Annex? With that, the comparison can move to that joint's resistance equations.

*Research-only, not for final engineering sign-off.*

Sources: AISC 360-16/22 Ch. J; EN 1993-1-8:2005 §3–7; BS EN 1993-1-8:2024 (BSI, 31 Mar 2024).
