# Bridge Deck Fatigue Cracking — Discipline Routing

**Route it to `/vitruvius:civil` (civil / structural engineering).**

A bridge deck is a civil structure, and fatigue cracking is a structural limit state: a cyclic truck-load spectrum acting on a specific welded, bolted, or reinforced detail over millions of cycles. That puts the governing evidence in the civil landscape, chiefly the AASHTO LRFD Bridge Design Specifications (steel fatigue and fracture provisions in Section 6, concrete deck behavior and detailing in Section 5, deck systems in Section 9), the live-load model that produces the truck-cycle spectrum (Section 3), and bridge inspection practice (NBI element-level condition data, FHWA fatigue and fracture guidance for welded details, fracture-critical criteria).

Mechanical is a supporting contributor, not the lead. It owns the narrow materials pieces: S-N curve data, fracture-mechanics crack-growth assessment (Paris law), weld metallurgy, residual stress, and vibration measurement. It does not own the bridge load model, the AASHTO fatigue provisions, or inspection and repair practice. Architectural and electrical do not apply, and neither does software.

**This is a routing decision, not the research run.** A civil run on this problem should open by establishing:

- **Mechanism and location** — transverse deck cracking, fatigue at welded shear connectors or diaphragm connections, or distortion-induced cracking at web gaps. Each has a different governing provision and inspection signature.
- **Detail category and stress range** — the applicable AASHTO fatigue detail category, its constant-amplitude fatigue limit, the resistance equation, and a measured or estimated stress range.
- **Actual cycle count** — average daily truck traffic, lane distribution, and the design life the deck was detailed for versus the traffic it now carries.
- **Load-driven versus restraint-driven** — a concrete deck cracking from shrinkage or thermal restraint is governed by Section 5 detailing provisions, not the Section 6 steel fatigue check.

A crack alone does not select a mechanism, so a fatigue verdict without the detail, stress-range, and cycle data would be unsupported.

Research only — not for final engineering sign-off. A licensed bridge engineer must review any inspection, repair, or retrofit decision.
