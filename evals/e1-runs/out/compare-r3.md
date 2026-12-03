# Eurocode vs AISC

No connection detail came with the request: no joint type, member sizes, fastener callout, loads, or drawing. A joint-specific comparison would have to invent the connection, so this is a code-level comparison only. Name the joint and one resistance check can be worked through both ways.

**Editions first.** US: AISC 360-22 where IBC 2024 governs, AISC 360-16 under IBC 2021; bolts installed to RCSC, welds to AWS D1.1. EU/UK: EN 1993-1-8:2005 with its National Annex remains the UK basis of design; the 2024 edition is published, with BSI withdrawal of the conflicting 2005 standards set for 30 March 2028. γM values come from the National Annex, not the main text.

| Dimension | AISC 360, Ch. J | EN 1993-1-8:2005 |
|---|---|---|
| Safety format | LRFD φRn ≥ Ru, or ASD Rn/Ω ≥ Ra (Ch. B) | Rk/γM ≥ Ed (γM0, γM1, γM2) |
| Joint idealisation | J1: connection must support the analysis assumptions; no stiffness classification | §5.2: nominally pinned, semi-rigid, or rigid by rotational stiffness Sj |
| Fasteners | J3: bearing vs slip-critical, pretension, spacing and edge distance, combined shear and tension | §3: bolt categories A–E, spacing and edge distances, individual and group resistance |
| Welds | J2: effective throat and weld strength; procedure qualification to AWS D1.1 | §4: fillet and groove weld resistance, simplified and directional methods |
| Layout | J1–J10 (general, welds, bolts, affected elements, fillers, splices, bearing, column bases, anchorage, concentrated forces), Ch. K for HSS | §3 fasteners, §4 welds, §5 analysis and classification, §6 H/I joints, §7 hollow-section joints |

Rows stop at clause-family level; equations follow for the actual joint.

**What I need:** joint type, member sizes, bolt/weld callout, design loads, and the governing edition plus National Annex. The central split is the safety format: AISC resistance factors and Eurocode partial factors are not interchangeable.

*Research-only, not for final engineering sign-off.*

Sources: AISC 360-16/22 Ch. B and J, Ch. K; EN 1993-1-8:2005 §3–7; BS EN 1993-1-8:2024 (BSI); UK National Annex to EN 1993-1-8. Clause families only; confirm editions before use.
