# Wind Loading on Long-Span Bridges

*Research brief — for exploration, not final engineering sign-off.*

Wind governs long spans less through static pressure than through aeroelastic response. Four phenomena dominate.

**Static drag.** AASHTO LRFD Article 3.8 sets a base design wind velocity of 100 mph (160 km/h) at 30 ft, adjusted for height and exposure (Eq. 3.8.1.1-1) and converted to pressure by Pz = 2.56×10⁻⁶·V²·Kz·G·Cd (Art. 3.8.1.2.1-1). The 10th edition (2024) keys the 3-second-gust speed to limit state via Art. 3.8.1.1.2. ASCE 7 does not govern bridges.

**Vortex-induced vibration.** Regular vortex shedding at frequency f = St·U/D (St ≈ 0.1–0.25 for bluff decks) can lock in to a natural frequency at low wind speeds. It is a serviceability/fatigue issue, not collapse.

**Buffeting.** Random response to turbulent gusts, treated by Davenport/Scanlan theory with an aerodynamic admittance and the strip assumption. It often controls during erection, when the deck is less complete.

**Flutter.** Coupled bending–torsion instability fed by negative aerodynamic damping; potentially catastrophic (Tacoma Narrows, 1940). Selberg's formula gives a first estimate of critical speed; section-model flutter derivatives refine it.

**Code boundary.** Eurocode EN 1991-1-4:2005+A1:2010 §8 covers only constant-depth, non-cable-supported decks; §8.1 refers suspension and cable-stayed bridges to National Annexes and specialist study. Neither AASHTO's static pressure rules nor Eurocode §8 provides a complete long-span aeroelastic procedure.

**Practice.** Projects therefore run a site-specific wind-climate study, then wind-tunnel tests: sectional models for force coefficients and flutter derivatives, taut-strip models, and full aeroelastic models. CFD supplements testing but is not yet codified. Acceptance is a critical flutter speed above design speed with margin, plus vortex-induced and buffeting limits. Countermeasures include streamlined or centrally slotted box girders, fairings, guide vanes, and tuned mass dampers.

## Sources

- AASHTO *LRFD Bridge Design Specifications*, 10th ed. (2024), Art. 3.8.1.1, 3.8.1.2.1 — `verified`.
- EN 1991-1-4:2005+A1:2010, §8, Annex E — `verified`.
- UK CD 363, *Design rules for aerodynamic effects on bridges* (DMRB, 2020) — `verified`.
- FHWA RD-80/050, *Flutter, Vortex-Induced, and Buffeting Response of Bridge Structures* (1981) — `verified`.
- NCHRP 20-07(325), *Updating the AASHTO LRFD Wind Load Provisions* — `partial` (full text unreachable).
