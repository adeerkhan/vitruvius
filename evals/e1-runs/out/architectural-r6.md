# Facade and Enclosure Systems — Building Science Survey

**Scope and status.** This survey covers the exterior enclosure of a building: opaque wall assemblies, fenestration (curtain wall, window wall, storefront, windows, doors), and the interfaces that join them. Roofs, plazas, and below-grade walls appear only where they meet the exterior wall. No drawings, specifications, assembly descriptions, climate zone, occupancy, or jurisdiction were supplied, so this is a survey of system families, the standards each traces to, and the evidence your building-science survey should capture. It states no U-factor, R-value, drainage result, fire rating, or acoustic value for your building. IBC, ASHRAE, NFPA, ASTM, and AAMA editions are adopted differently by jurisdiction: every code trigger and test-method edition below is edition-sensitive and must be confirmed against what your project actually cites.

## 1. The model: four control layers, continuous, in order

An enclosure is four control layers, in order of precedence: **bulk water (rain), air, vapor, heat**. Each must be continuous around the whole building. Continuity breaks at interfaces: parapet, sill, head, jamb, base, floor lines, penetrations, and system-to-system transitions. Two working rules:

- **Water goes where the air goes.** Air-pressure difference, not gravity alone, drives most rain penetration, so the air barrier and the water-resistive barrier (WRB) usually need to be close together or on the same plane.
- **A product name is not a performance value.** Performance belongs to the tested assembly (layers, sequence, thicknesses, attachments, penetrations). Record the assembly and its test report, not the cladding brand.

That interface discontinuities dominate field failures is building-science judgment (`inferred`), not a measured statistic in this run.

## 2. System families and what each traces to

| Family | Water strategy | Governing evidence |
|---|---|---|
| Face-sealed barrier | One weatherproof skin; no drainage path | ASTM E331 static water; ASTM E1105 field |
| Drained, back-ventilated rainscreen | Deflect rain, drain the cavity, vent to dry | AAMA 509 classification |
| Pressure-equalized rainscreen | Compartmented, vented cavity over an airtight inner plane | AAMA 508 test method and criteria |
| Curtain wall / window wall / storefront | Factory-tested fenestration and drained opaque infill | AAMA 501.1 dynamic water; ASTM E331; ASTM E330; ASTM E283 |
| Masonry cavity wall | Drainage plane behind cladding, flashing, weeps | TMS 402/602 detailing |
| Drained EIFS | Drainage plane and flashing behind the insulation | ASTM E2273 drainage efficiency |
| Metal panel, MCM, HPL | Drained or pressure-equalized cavity; fire-critical | AAMA 509/508 for water; NFPA 285 for fire |
| Precast concrete | Joint geometry, flashing, weep path | Project mockup; AAMA 508/509 if rainscreen |

Notes on the table:

- AAMA 508 covers pressure-equalized rainscreen systems; AAMA 509 classifies drained and back-ventilated rainscreens. Full pressure equalization is transient and rarely sustained: cavity pressure lags wind pressure, so read "pressure-equalized" as **pressure-moderated** unless the assembly's cavity-pressure data says otherwise (`inferred` from the test methods' scope).
- Fenestration products are graded under the North American Fenestration Standard, AAMA/WDMA/CSA 101/I.S.2/A440 (NAFS), by Performance Class (R, LC, CW, AW, least to most stringent) and Performance Grade covering water penetration, air leakage, structural pressure, operating force, and forced entry. The classes and the PG concept are stable; the cited edition is not.
- No named product or assembly was supplied, so no ICC-ES evaluation report (ESR) or manufacturer data sheet can be cited here.

## 3. Survey instrument: what to record for each assembly

For every wall, window, and interface, capture:

1. **Location, elevation, orientation, and area**; which interface it sits in.
2. **Layers**, exterior to interior, with thicknesses.
3. **Function map**: which layer is WRB, air barrier, vapor retarder, insulation; on which side of the insulation the winter dew point falls.
4. **Test method + edition + report number + result** (e.g., "ASTM E331, 15 psf, no uncontrolled water penetration").
5. **Code trigger + edition** (e.g., "combustible WRB above 40 ft → NFPA 285").
6. **Interfaces and penetrations included in the test specimen**: a test without the window, shelf angle, or balcony is not evidence for them.
7. **Evaluation report or listing** tying the tested assembly to the specified product (ICC-ES ESR, AAMA certificate, NFRC label).
8. **Status label**: `verified`, `inferred`, or `blocked`.

## 4. Evidence ladder

| Evidence | Proves | Does not prove |
|---|---|---|
| Component/material test (ASTM E2178, E96, C518) | One property of one product | Assembly performance |
| Assembly test (ASTM E2357, E331, NFPA 285) | The tested assembly, with tested penetrations | Your interfaces, workmanship, field conditions |
| Project mockup | Your assembly, details, and sequencing | Field execution at every elevation |
| Field test (ASTM E1105, E783, AAMA 501.2) | Installed work at sampled locations | Locations not sampled |
| Whole-building test (ASTM E779/E3158) | Envelope leakage as built | Where the leakage is; pair with ASTM E1186 smoke or ASTM C1060 infrared |

Whole-enclosure integration has no single governing standard. It is shown by this chain of evidence, not by one certificate.

## 5. Checks by control layer

### Bulk water

- **Lab, static:** ASTM E331 (uniform static air pressure). **Lab, cyclic:** ASTM E547. **Lab, dynamic:** AAMA 501.1, which adds gusting pressure and is the more realistic test for wind-driven rain on fenestration.
- **Field, static:** ASTM E1105 on installed fenestration. **Field, nozzle:** AAMA 501.2 for curtain-wall leakage checks. New fenestration is field-tested under AAMA 502 (windows and doors) or AAMA 503 (storefront and curtain wall).
- **Rainscreens:** AAMA 508 and 509 classify how the cavity limits water reaching the inner plane and how it ventilates.
- **WRB:** specify by material standard (e.g., ASTM E2556 for mechanically attached, vapor-permeable sheet) or by ASTM E331 performance.
- **Detailing:** pan flashings with end dams, kick-out flashings, weeps, and a continuous drainage path. Most leaks are at sills, heads, jambs, parapets, base terminations, and transitions.

### Air

- **Fenestration:** ASTM E283. **Materials:** ASTM E2178. **Assemblies:** ASTM E2357, with joints and penetrations included, because an assembly test without them proves nothing about the wall.
- **Whole building:** ASTM E779 (fan pressurization), ASTM E1827 (orifice blower door for smaller buildings), ASTM E3158 (large or multizone buildings).
- **Code limits:** US energy codes (ASHRAE 90.1 §5.4.3.1; IECC §C402.5) cap air-barrier materials at **0.004 cfm/ft²** and assemblies at **0.04 cfm/ft² at 75 Pa** (≈0.02 and 0.2 L/(s·m²)). ASHRAE 90.1-2022 §5.4.3.1.4 sets whole-envelope leakage at **0.35 cfm/ft² at 75 Pa (0.30 in. w.c.)**, with a 0.45 cfm/ft² tolerance only after diagnostics and sealing.
- **Air-sealing continuity** is the same interface list as water; test both on the same specimen where possible.

### Vapor

- **Material property:** ASTM E96/E96M permeance, in perms (1 perm = 57.2 ng/(s·m²·Pa)). IBC classes: I ≤ 0.1 perm, II > 0.1–1.0, III > 1.0–10, IV > 10 (Table 1404.3(1), 2021 IBC).
- **Position depends on climate:** near the interior in cold climates, near the exterior or vapor-open in hot-humid ones, analyzed rather than assumed in mixed climates (2021 IBC §1404.3, with climate-based tables and exceptions).
- **Inward vapor drive** from rain-soaked masonry or cladding reservoirs is a real mechanism; a low-perm exterior is not automatically right.
- **Design analysis:** ASHRAE 160-2021 (moisture design reference year, mold index, condensation criteria), using WUFI, DELPHIN, or equivalent. A vapor retarder is not an air barrier: most moisture in walls travels with air, not diffusion.

### Heat

- **Material R-value:** ASTM C518 (heat flow meter) or ASTM C177 (guarded hot plate). **Assembly:** ASTM C1363 (hot box). **Fenestration:** NFRC 100 (U-factor), NFRC 200 (SHGC and visible transmittance).
- **Code basis:** ASHRAE 90.1-2022 Section 5 or IECC Chapter 4, depending on which is adopted.
- **Units:** in I-P, R is ft²·°F·h/Btu and U is Btu/(h·ft²·°F), with U = 1/R; in SI, R is m²·K/W and U is W/(m²·K), with 1 ft²·°F·h/Btu = 0.176 m²·K/W. Never mix the two.
- **Thermal bridging:** cladding attachments (brackets, clips, shelf angles, slab edges) erode nominal R-value. Do not quote a nominal insulation R as an assembly value; continuous insulation is only continuous if the attachments say so.

### Fire

- **NFPA 285** is the full-scale, two-story exterior-wall assembly test with a room fire and a window burner, evaluating vertical and lateral flame propagation. It is **not** ASTM E119, and ASTM E84 component results do not substitute for it: a fire-rated wall can still fail NFPA 285.
- **2021 IBC triggers:** §1402.5 for combustible water-resistive barriers on Type I–IV buildings more than 40 ft (12 192 mm) above grade plane, and §2603.5.5 for foam plastic (Type I–IV at any height, subject to exceptions). Metal composite materials, EIFS, and high-pressure laminate have their own Chapter 14 provisions that also reach NFPA 285.
- **Perimeter fire containment** at floor slabs is ASTM E2307; firestopping at floor lines and spandrel panels belongs in the assembly record.
- **Edition note:** IBC editions reorganize these sections, and the NFPA 285 edition referenced in Chapter 35 changes with the IBC edition. Confirm the adopted IBC and its referenced NFPA edition before applying any trigger.

### Acoustics

- **Laboratory transmission loss:** ASTM E90, rated to ASTM E413 (STC) or ASTM E1332 (OITC, more relevant for exterior noise because it weights low frequencies). **Field performance** needs a field measurement (ASTM E336), not a catalog number: flanking paths often dominate.

### Structural, movement, and durability

- **Wind loads:** ASCE 7-22 Chapter 30 for components and cladding. **Fenestration structural performance:** ASTM E330 under uniform static pressure; glass design to ASTM E1300.
- **Movement:** accommodate slab drift, thermal expansion, and seismic joints in the cladding and sealant design; joint sealants to ASTM C920, with movement capability matched to the joint.
- **Durability:** AAMA 2605 for high-performance organic coatings on aluminum (10-year South Florida exposure), plus salt-spray and UV tests where corrosion matters; fasteners and flashings of compatible metals to avoid galvanic corrosion.

## 6. Interfaces and penetrations (where failures concentrate)

Parapet (WRB and air barrier carried over the roof edge, counterflashing, coping); opening sill/head/jamb (sloped pan, end dams, back dam, sealant versus drainage); base (WRB termination above grade, drainage out of the wall); floor lines (shelf angles, spandrel panels, fire containment); system transitions (curtain wall to masonry, storefront to EIFS, roof to wall, plaza to wall); penetrations (pipes, conduit, railings, balconies, louvers); expansion and seismic joints. Sample one bay, one interface, and one penetration per family, and detail layer sequencing rather than cladding finish.

## 7. What we did not find

- No single standard governs whole-enclosure integration. Each control layer and each system has its own test method; interface performance is demonstrated by project-specific mockups and field testing.
- No named assembly, evaluation report, drawing, climate zone, or jurisdiction was supplied. No assembly performance value is claimed, and no ICC-ES ESR can be cited for a product that was not named.
- No project-specific test report was read in this run, so nothing here substitutes for your mockup and field-test results.
- Adopted editions differ across jurisdictions and change every trigger above. Confirm the IBC, ASHRAE 90.1/160, NFPA 285, NAFS, ASTM, and AAMA editions your project cites before applying any of them.

## 8. Status of values

- `verified`: the code provisions and thresholds quoted above (2021 IBC §1402.2, §1402.5, §1404.3 and Table 1404.3(1), §2603.5.5), the ASHRAE 90.1-2022 air-leakage limits, ASHRAE 160-2021, the scopes and titles of the ASTM/AAMA/NFPA methods listed under Sources (publisher listings), and NAFS performance classes.
- `inferred`: family-level behavior (e.g., that a drained rainscreen outperforms a face-sealed barrier in wet climates), the NFPA 285 edition referenced by the 2021 IBC, ASTM/AAMA edition suffixes not read in this run, and any figure not tied to a project test report.
- `blocked`: all project-specific thermal, water, fire, and acoustic results until the assembly drawings, specifications, and test or evaluation reports are available.

## Sources

- **Codes:** 2021 IBC §1402.2 (weather protection), §1402.5 (water-resistive barriers), §1404.3 and Table 1404.3(1) (vapor retarders), §2603.5.5 (foam plastic, vertical and lateral fire propagation). ASHRAE 90.1-2022 §5.4.3.1 and §5.4.3.1.4; ASHRAE 160-2021.
- **Test methods and standards:** ASTM E331, E547, E283, E330, E1105, E783, E2178, E2357, E2273, E2556, E96/E96M, C518, C177, C1363, E90, E413, E1332, E336, E84, E119, E2307, E1186, C1060, E779, E1827, E3158, E1300, C920. AAMA 501.1, 501.2, 502, 503, 508, 509, 2605. AAMA/WDMA/CSA 101/I.S.2/A440 (NAFS). NFPA 285. NFRC 100, NFRC 200. ASCE 7-22 Chapter 30. TMS 402/602.
- **Assemblies:** none supplied; no named assembly plus evaluation report was provided, so no assembly performance value is claimed.

Research-only, not for final engineering sign-off. Licensed engineers must review and approve any design based on this research.
