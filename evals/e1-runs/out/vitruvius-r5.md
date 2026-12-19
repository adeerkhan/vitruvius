# Bridge Deck Fatigue Cracking — Discipline Routing

**Route it to `/vitruvius:civil` — civil / structural engineering.**

A bridge deck is a civil structure, and fatigue cracking is a structural limit state: a cyclic live-load spectrum acting on a specific welded, bolted, or reinforced detail over millions of cycles. That places the governing evidence in the civil landscape, principally the AASHTO LRFD Bridge Design Specifications — Section 6.6 for steel fatigue (Fatigue I/II load combinations, detail categories A through E′, stress-range checks), Section 5 for concrete deck behavior and reinforcement detailing, and Section 9 for deck systems. The live-load model that produces the truck-cycle spectrum is in Section 3, and bridge inspection practice (NBI element-level condition data, FHWA fatigue and fracture guidance for welded details, fracture-critical criteria) is civil as well.

Mechanical is a supporting contributor, not the lead. Hand it only the narrow pieces it owns: S-N curve data, fracture-mechanics crack-growth assessment (Paris law), weld metallurgy, vibration measurement, or residual-stress questions. It does not own bridge load models, AASHTO fatigue provisions, or bridge inspection and repair practice. Architectural and electrical do not apply, and neither does software.

**Do not start the fatigue research here.** This is a routing decision. The civil run should begin by establishing:

- **Mechanism and location** — transverse deck cracking, fatigue of welded shear connectors or diaphragm connections, or distortion-induced cracking at web gaps; each has a different governing provision and inspection signature.
- **Detail category and stress range** — the AASHTO fatigue detail category, its constant-amplitude fatigue limit, the applicable resistance equation, and a measured or estimated stress range.
- **Actual cycle count** — average daily truck traffic, lane distribution, and the design life the deck was detailed for versus the traffic it now carries.
- **Load-driven versus restraint-driven** — a concrete deck cracking from shrinkage or thermal restraint is governed by Section 5 detailing provisions, not the Section 6 steel fatigue check.

A crack alone does not select a mechanism, so a fatigue verdict without the detail and stress-range data would be unsupported.

Research only — not for final engineering sign-off. A licensed bridge engineer must review any inspection, repair, or retrofit decision.
