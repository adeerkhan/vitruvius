# Facade and Enclosure Systems — Building Science Survey

**Scope.** This survey covers the exterior enclosure of buildings: opaque wall assemblies and fenestration (curtain wall, window wall, storefront, windows, doors). Roofs appear only where a parapet or roof-to-wall transition is the interface in question. No project drawings, climate zone, or jurisdiction were supplied, so this is a survey of standard scopes and family behavior — it cannot give your building's U-factors, R-values, drainage results, or fire ratings. Adopted IBC and ASHRAE editions vary by jurisdiction, and every trigger below is edition-sensitive.

## The model: four control layers, continuous, in order

An enclosure is four control layers, in order of precedence: **bulk water (rain), air, vapor, heat**. Each must be continuous around the whole building, and continuity is broken at interfaces — parapet, sill, head, jamb, base, floor lines, penetrations, and system-to-system transitions. In practice, most field failures are interface discontinuities, not cladding material failures; that ranking is `inferred` from building-science practice, not a measured statistic here. Two working rules:

- **Water goes where the air goes.** Air-pressure difference, not gravity alone, drives most rain penetration, which is why the air barrier and the water-resistive barrier (WRB) usually need to be close together or on the same plane.
- **A product name is not a performance value.** Performance belongs to the tested assembly (layers, sequence, thicknesses, attachments, penetrations), so record the assembly and its test report, not the cladding brand.

## System families

| Family | Water strategy | Governing evidence |
|---|---|---|
| Face-sealed barrier | One weatherproof skin; no drainage path | ASTM E331 static water |
| Drained, back-ventilated rainscreen | Deflect, drain the cavity, vent to dry | AAMA 509-22 classification |
| Pressure-equalized rainscreen | Compartmented, vented cavity over an airtight inner plane | AAMA 508-21 |
| Curtain / window wall / storefront | Factory-tested fenestration and drained infill | AAMA 501.1 dynamic water; ASTM E331; ASTM E330; ASTM E283 |
| Masonry cavity wall; drained EIFS | Drainage plane behind cladding, flashing, weeps | TMS 402/602 detailing; ASTM E2273 for EIFS drainage |

AAMA 508-21 is the *Voluntary Test Method and Specification for Pressure Equalized Rain Screen Wall Cladding Systems*; AAMA 509-22 is the *Voluntary Test and Classification Method for Drained and Back Ventilated Rainscreen Wall Cladding Systems*. Full pressure equalization is transient and rarely sustained; cavity pressure lags wind pressure, so read "pressure-equalized" as **pressure-moderated** unless the assembly's cavity-pressure data says otherwise (`inferred` from the test method's scope).

## What to record for each assembly

1. **Name and layers**, exterior to interior, with thicknesses.
2. **Which layer does which job** — the WRB, air barrier, vapor retarder, and insulation may be one product or four; say which is which and on which side of the insulation the dew point falls.
3. **Test method + edition + report number + result** (e.g., "ASTM E331, 15 psf, no uncontrolled water penetration").
4. **Code trigger + edition** (e.g., "2021 IBC §1402.5 → NFPA 285 required").
5. **Interfaces and penetrations included in the test specimen** (a test without the window, shelf angle, or balcony is not evidence for them).
6. **Status label** (`verified` / `inferred` / `blocked`).

## Control-layer checks

- **Bulk water:** lab static ASTM E331; lab dynamic AAMA 501.1; field static ASTM E1105. Detail pan flashings with end dams, kick-out flashings, weeps, and a continuous drainage path. The WRB itself is specified by material standard (e.g., ASTM E2556 for building wrap) or by ASTM E331 performance.
- **Air:** assembly leakage to ASTM E2357 with penetrations included; material permeance to ASTM E2178. US energy codes cap materials at 0.004 cfm/ft² and assemblies at 0.04 cfm/ft² at 75 Pa (≈0.02 and 0.2 L/(s·m²)). Whole-building testing: ASTM E3158 (large or multizone), or ASTM E779 / E1827 (small single-zone). ASHRAE 90.1-2022 §5.4.3.1.4 sets **0.35 cfm/ft² at 75 Pa (0.30 in. w.c.)**, with a 0.45 cfm/ft² tolerance only after diagnostics and sealing.
- **Vapor:** material permeance to ASTM E96, in perms (1 perm = 57.2 ng/(s·m²·Pa)); IBC classes: I ≤ 0.1 perm, II 0.1–1.0, III 1.0–10, IV > 10. Position depends on climate: near the interior in cold climates, near the exterior (or vapor-open) in hot-humid ones, and analyzed in mixed climates. Inward vapor drive from rain-soaked masonry or cladding reservoirs is a real mechanism. Hygrothermal simulation to ASHRAE 160-2021 (moisture design reference year, mold index, condensation limits), using a tool such as WUFI or DELPHIN.
- **Heat:** material R-value to ASTM C518 (heat flow meter) or ASTM C177 (guarded hot plate); assembly to ASTM C1363 (hot box); fenestration U-factor and SHGC to NFRC 100 / NFRC 200; envelope U-factors, continuous insulation, and thermal bridging to ASHRAE 90.1-2022 Section 5 (or IECC Chapter 4 where adopted). Units: I-P R is ft²·°F·h/Btu and U is Btu/(h·ft²·°F), U = 1/R; SI R is m²·K/W and U is W/(m²·K), with 1 ft²·°F·h/Btu = 0.176 m²·K/W. Cladding attachments (brackets, clips, shelf angles) erode nominal R-value; do not quote a nominal insulation R as an assembly value.
- **Fire:** exterior-wall propagation to NFPA 285 (a full-scale, two-story assembly test with a room fire and a window burner) — **not** ASTM E119. A fire-rated wall can still fail NFPA 285, and ASTM E84 component results do not substitute for the assembly test. 2021 IBC triggers: **§1402.5** for combustible WRBs on Type I–IV buildings more than 40 ft (12 192 mm) above grade plane, and **§2603.5.5** for foam plastic (Type I–IV at any height, subject to exceptions). Metal composite material, EIFS, and HPL/routes have their own Chapter 14 sections that also reach NFPA 285. Perimeter fire containment at floor slabs is ASTM E2307; the effect of openings is ASTM E2874.
- **Acoustics:** laboratory transmission loss to ASTM E90; field performance needs a field measurement, not a catalog number.

## Interfaces to detail (where failures concentrate)

Parapet (WRB and air barrier carried over the roof edge, counterflashing, coping); sill/head/jamb at openings (sloped pan, end dams, back dam, sealant vs. drainage); base (WRB termination above grade, drainage out of the wall); floor lines (shelf angles, spandrel panels, fire containment); system transitions (curtain wall to masonry, storefront to EIFS); and penetrations (pipes, conduit, railings, balconies). Sample one bay, one interface, and one penetration per family, and detail the layer sequencing rather than the cladding finish.

## Impact vs. evidence

The strongest documented lever is moisture control at interfaces (water and air continuity), while the weakest standardized evidence is exactly there: whole-enclosure integration has no single governing standard and is proven by project mockups and field testing. Material thermal properties are well standardized but typically secondary to moisture failure modes in the field. This ranking is engineering judgment (`inferred`), not a measured comparison.

## What we did not find

- No single standard governs whole-enclosure integration. Each layer and each system has its own test, and interface performance is demonstrated by project-specific mockup and field testing, not by a certificate.
- No named assembly, evaluation report, drawing, climate zone, or jurisdiction was supplied. No assembly performance value is claimed, and no ICC-ES evaluation report (ESR) can be cited for a product that was not named.
- Adopted editions differ: the 2021 IBC's §1402.5 is titled "Water-resistive barriers", while the 2024 IBC restructures §1402.5 as "Vertical and lateral flame propagation" with subsections §1402.5.1–§1402.5.5. Confirm which edition your jurisdiction enforces before applying any trigger.

## Status of values

- `verified`: the IBC provisions and thresholds quoted above (read in code text), the ASHRAE 90.1-2022 air-leakage limit and test methods, and the titles and scopes of the standards listed under Sources (publisher listings).
- `inferred`: family-level behavior (e.g., that a drained rainscreen outperforms a face-sealed barrier in wet climates), ASTM/FGIA edition suffixes not read in this run, and any figure not tied to a project test report.
- `blocked`: all project-specific thermal, water, fire, and acoustic results until the assembly drawings, specifications, and test or evaluation reports are available.

## Sources

- **Codes:** 2021 IBC §1402.2 (weather protection), §1402.5 (water-resistive barriers), §2603.5.5 (foam plastic, vertical and lateral fire propagation). ASHRAE 90.1-2022 §5.4.3.1 and §5.8.3; ASHRAE 160-2021.
- **Test methods:** ASTM E331, E330, E283, E2178, E2357, E2273, C518, C1363, E90, E96, E1105, E779, E1827, E3158, E2307, E2874. AAMA 501.1, AAMA 508-21, AAMA 509-22. NFPA 285-2019 (the edition referenced by the 2021 IBC). NFRC 100 / NFRC 200. ASCE 7-22 Chapter 30 (components and cladding wind loads). TMS 402/602.
- **Assemblies:** none supplied; no named assembly plus evaluation report was provided, so no assembly performance value is claimed.

Research-only; not for final engineering sign-off.
