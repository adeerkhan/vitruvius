# Bridge Deck Fatigue Cracking — Discipline Routing

**Route it to `/vitruvius:civil` — civil / structural engineering.**

Bridge-deck fatigue is a structural-limit-state problem: a structure, a cyclic load spectrum, and a connection detail interacting over time. It is not primarily a materials-science or machine-design question, so mechanical is a supporting input at most, not the lead discipline.

The governing evidence sits in the civil landscape:

- **AASHTO LRFD Bridge Design Specifications, Section 6** — steel fatigue: Fatigue I and Fatigue II load combinations, detail categories (A through E′), constant-amplitude fatigue limits, and the fatigue resistance equation.
- **AASHTO LRFD Section 5** — concrete deck cracking, reinforcement detailing, and shrinkage/thermal restraint, which is a different mechanism from load-driven fatigue.
- **AASHTO LRFD Section 3** — the live-load model that generates the truck-cycle spectrum.
- **Practice sources** — state DOT bridge inspection manuals and NBI element-level condition data, plus FHWA fatigue and fracture guidance for welded details.

What the civil run should establish before anyone calls it fatigue:

- **Mechanism and location** — transverse deck cracking, welded shear-connector or diaphragm fatigue, or distortion-induced web-gap cracking; each has its own provision and inspection signature.
- **Detail category and stress range** — needed to apply the AASHTO resistance check.
- **Actual cycle count** — average daily truck traffic, lane distribution, and design life versus current traffic.
- **Load-driven versus restraint-driven** — shrinkage or thermal cracking is governed by Section 5 detailing, not Section 6 fatigue.

**Mechanical's narrow role.** Hand off only S-N curve data, fracture-mechanics crack-growth assessment (Paris law), or weld metallurgy and residual-stress questions. Mechanical does not own bridge load models, AASHTO fatigue provisions, or inspection practice.

**Caution.** A visible crack does not select a mechanism. Defer the root-cause call until the crack pattern, detail drawings, and traffic data are in hand; a fatigue verdict without the detail category and a measured or estimated stress range is unsupported.

Research only — not for final engineering sign-off. A licensed bridge engineer must review any repair or retrofit decision.
