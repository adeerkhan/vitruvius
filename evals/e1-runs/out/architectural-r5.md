# Facade and Enclosure Systems — Building Science Survey

**Scope and status.** This survey covers the exterior enclosure: opaque wall assemblies and fenestration (curtain wall, window wall, storefront, windows, doors). Roofs appear only where a parapet or roof-to-wall transition is the interface in question. No project drawings, assembly descriptions, climate zone, occupancy, or jurisdiction were supplied, so this is a survey of system families and verification methods, not an assessment of your building. No thermal, water, fire, or acoustic value is claimed for your project. IBC and ASHRAE editions are adopted differently by jurisdiction, so every trigger below is edition-sensitive and must be confirmed against the code your authority having jurisdiction enforces.

## The working model: four control layers, continuous, in order

An enclosure is four control layers, in order of precedence: **bulk water (rain), air, vapor, heat**. Each must be continuous around the whole building. Continuity is broken at interfaces: parapet, sill, head, jamb, base, floor lines, penetrations, and system-to-system transitions. In practice, most field failures are interface discontinuities rather than cladding-material failures; that ranking is building-science judgment (`inferred`), not a measured statistic in this run. Two working rules:

- **Water goes where the air goes.** Air-pressure difference, not gravity alone, drives most rain penetration, which is why the air barrier and the water-resistive barrier (WRB) usually need to be close together or on the same plane.
- **A product name is not a performance value.** Performance belongs to the tested assembly (layers, sequence, thicknesses, attachments, penetrations). Record the assembly and its test report, not the cladding brand.

## System families

| Family | Water strategy | Governing evidence |
|---|---|---|
| Face-sealed barrier | One weatherproof skin; no drainage path | ASTM E331 static water |
| Drained, back-ventilated rainscreen | Deflect rain, drain the cavity, vent to dry | AAMA 509-22 classification |
| Pressure-equalized rainscreen | Compartmented, vented cavity over an airtight inner plane | AAMA 508-21 |
| Curtain wall / window wall / storefront | Factory-tested fenestration and drained infill | AAMA 501.1 dynamic water; ASTM E331; ASTM E330; ASTM E283 |
| Masonry cavity wall | Drainage plane behind cladding, flashing, weeps | TMS 402/602 detailing |
| Drained EIFS | Drainage plane and flashing behind the insulation | ASTM E2273 drainage efficiency |

AAMA 508-21 is the *Voluntary Test Method and Specification for Pressure Equalized Rain Screen Wall Cladding Systems*; AAMA 509-22 is the *Voluntary Test and Classification Method for Drained and Back Ventilated Rainscreen Wall Cladding Systems*. Full pressure equalization is transient and rarely sustained: cavity pressure lags wind pressure, so read "pressure-equalized" as **pressure-moderated** unless the assembly's cavity-pressure data says otherwise (`inferred` from the test method's scope).

Fenestration is graded under the North American Fenestration Standard (NAFS), AAMA/WDMA/CSA 101/I.S.2/A440. Products carry a Performance Class (R, LC, CW, AW, least to most stringent) and a Performance Grade (PG) tested for water penetration, air leakage, structural pressure, operating force, and forced entry. Confirm the NAFS edition the project specification cites; the classes and the PG concept are stable, the edition is not.

## Assembly record: what to capture for each system

1. **Name and layers**, exterior to interior, with thicknesses.
2. **Which layer does which job** — WRB, air barrier, vapor retarder, and insulation may be one product or four. Say which is which, and which side of the insulation the winter dew point falls on.
3. **Test method + edition + report number + result** (e.g., "ASTM E331-00(2023), 15 psf, no uncontrolled water penetration").
4. **Code trigger + edition** (e.g., "2021 IBC §1402.5, combustible WRB above 40 ft → NFPA 285").
5. **Interfaces and penetrations included in the test specimen** — a test without the window, shelf angle, or balcony is not evidence for them.
6. **Evaluation report or listing** (ICC-ES ESR, AAMA certificate, NFRC label) tying the tested assembly to the product actually specified.
7. **Status label** (`verified` / `inferred` / `blocked`).

## Checks by control layer

### Bulk water

- **Lab, static:** ASTM E331-00(2023), uniform static air pressure. **Lab, cyclic:** ASTM E547. **Lab, dynamic:** AAMA 501.1-17, which adds gusting pressure and is the more realistic test for wind-driven rain on fenestration.
- **Field, static:** ASTM E1105 on installed fenestration. **Field, nozzle:** AAMA 501.2 for curtain-wall leakage checks. New fenestration is field-tested under AAMA 502 (windows and doors) or AAMA 503 (storefront and curtain wall).
- **Rainscreens:** AAMA 508-21 and AAMA 509-22 classify how a cavity limits water reaching the inner plane and how it ventilates.
- **WRB:** specify by material standard (e.g., ASTM E2556 for mechanically attached, vapor-permeable sheet) or by ASTM E331 performance.
- **Detailing:** pan flashings with end dams, kick-out flashings, weeps, and a continuous drainage path. Most leaks are at sills, heads, jambs, parapets, base terminations, and transitions.

### Air

- **Fenestration:** ASTM E283. **Materials:** ASTM E2178. **Assemblies:** ASTM E2357-25, with penetrations and joints included, because an assembly test without them proves nothing about the wall.
- **Whole building:** ASTM E779 (fan pressurization), ASTM E1827 (blower-door alternative for smaller buildings), ASTM E3158 (large or multizone buildings).
- **Code limits:** US energy codes (ASHRAE 90.1 §5.4.3.1; IECC §C402.5.1.3–.4) cap air-barrier materials at **0.004 cfm/ft²** and assemblies at **0.04 cfm/ft² at 75 Pa** (≈0.02 and 0.2 L/(s·m²)). ASHRAE 90.1-2022 §5.4.3.1.4 sets whole-envelope leakage at **0.35 cfm/ft² at 75 Pa (0.30 in. w.c.)** (≈1.8 L/(s·m²)), with a 0.45 cfm/ft² tolerance only after diagnostics and sealing.
- **Air-sealing continuity** is the same interface list as water. Test the same specimen for both where possible.

### Vapor

- **Material property:** ASTM E96/E96M permeance, in perms (1 perm = 57.2 ng/(s·m²·Pa)). IBC Table 1404.3(1) classes: Class I ≤ 0.1 perm, Class II > 0.1–1.0, Class III > 1.0–10, Class IV > 10.
- **Position depends on climate:** near the interior in cold climates, near the exterior (or vapor-open) in hot-humid ones, and analyzed rather than assumed in mixed climates (2021 IBC §1404.3 requires a vapor retarder on the interior side of frame walls, with climate-based tables and exceptions).
- **Inward vapor drive** from rain-soaked masonry or cladding reservoirs is a real mechanism; a low-perm exterior is not automatically right.
- **Design analysis:** ASHRAE 160-2021 (moisture design reference year, mold index, condensation criteria), using a tool such as WUFI or DELPHIN. Also remember that a vapor retarder is not an air barrier: most moisture in walls is carried by air, not diffusion.

### Heat

- **Material R-value:** ASTM C518 (heat flow meter) or ASTM C177 (guarded hot plate). **Assembly:** ASTM C1363 (hot box). **Fenestration:** NFRC 100 (U-factor) and NFRC 200 (SHGC and visible transmittance).
- **Code basis:** ASHRAE 90.1-2022 Section 5 or IECC Chapter 4, depending on which is adopted.
- **Units:** in I-P, R is ft²·°F·h/Btu and U is Btu/(h·ft²·°F), with U = 1/R; in SI, R is m²·K/W and U is W/(m²·K), with 1 ft²·°F·h/Btu = 0.176 m²·K/W. Never mix the two.
- **Thermal bridging:** cladding attachments (brackets, clips, shelf angles, slab edges) erode nominal R-value. Do not quote a nominal insulation R as an assembly value; continuous insulation is only continuous if the attachments say so.

### Fire

- **NFPA 285** is a full-scale, two-story assembly test with a room fire and a window burner, evaluating vertical and lateral flame propagation. It is **not** ASTM E119, and ASTM E84 component results do not substitute for it: a fire-rated wall can still fail NFPA 285.
- **2021 IBC triggers:** §1402.5 for combustible water-resistive barriers on Type I–IV buildings more than 40 ft (12 192 mm) above grade plane, and §2603.5.5 for foam plastic (Type I–IV at any height, subject to exceptions). The 2021 IBC references the NFPA 285 edition listed in its Chapter 35 (2019 in the base edition; the edition is `inferred` here and should be confirmed).
- **Other assembly provisions:** metal composite materials, EIFS, and high-pressure laminate have their own Chapter 14 fire provisions that also reach NFPA 285. Combustible exterior wall coverings are height-limited.
- **Perimeter fire containment** at floor slabs is ASTM E2307 (interior spread), and the exterior spandrel/opening condition is ASTM E2874. Firestopping at floor lines and spandrel panels belongs in the assembly record.
- **Edition note:** the 2024 IBC restates §1402.5 as "Vertical and lateral flame propagation" with subsections, and consolidates compliance methods. Confirm which edition your jurisdiction enforces before applying any trigger.

### Acoustics

- **Laboratory transmission loss:** ASTM E90, rated to ASTM E413 (STC) or ASTM E1332 (OITC; more relevant for exterior noise because it weights low frequencies). **Field performance** needs a field measurement (ASTM E336), not a catalog number: flanking paths often dominate.

### Structural and durability

- **Wind loads:** ASCE 7-22 Chapter 30 for components and cladding; **assembly performance:** ASTM E330 for structural performance of fenestration under uniform static pressure.
- **Durability of finishes:** AAMA 2605 for high-performance organic coatings on aluminum (requires 10-year South Florida outdoor exposure), plus salt-spray and UV tests where corrosion is a concern.

## Interfaces to detail (where failures concentrate)

Parapet (WRB and air barrier carried over the roof edge, counterflashing, coping); sill/head/jamb at openings (sloped pan, end dams, back dam, sealant versus drainage); base (WRB termination above grade, drainage out of the wall); floor lines (shelf angles, spandrel panels, fire containment); system transitions (curtain wall to masonry, storefront to EIFS, roof to wall); and penetrations (pipes, conduit, railings, balconies). Sample one bay, one interface, and one penetration per family, and detail layer sequencing rather than cladding finish.

## Verification ladder: lab, mockup, field

| Evidence | What it proves | What it does not |
|---|---|---|
| Material/component test (e.g., ASTM E2178, E96, C518) | One property of one product | Assembly performance |
| Assembly test (e.g., ASTM E2357, E331, NFPA 285) | The tested assembly, with the tested penetrations | Your interfaces, workmanship, or field conditions |
| Project mockup | Your assembly, your details, your sequencing | Field execution at every elevation |
| Field test (ASTM E1105, E783, AAMA 501.2) | The installed work at the sample location | Locations not sampled |
| Whole-building test (ASTM E779/E3158) | Envelope leakage as built | Where the leakage is (pair with ASTM E1186 smoke/depressurization or infrared per ASTM C1060) |

Whole-enclosure integration has no single governing standard. It is demonstrated by project-specific mockups and field testing, and by a chain of assembly reports, not by one certificate.

## Impact vs. evidence

The strongest documented lever is moisture control at interfaces (water and air continuity), while the weakest standardized evidence is exactly there: each layer and each system has its own test, and interface performance is proven only by project mockups and field testing. Material thermal properties are well standardized but typically secondary to moisture failure modes in the field. This ranking is engineering judgment (`inferred`), not a measured comparison.

## What we did not find

- No single standard governs whole-enclosure integration. Each control layer and each system has its own test method.
- No named assembly, evaluation report, drawing, climate zone, or jurisdiction was supplied. No assembly performance value is claimed, and no ICC-ES evaluation report (ESR) can be cited for a product that was not named.
- No project-specific test report exists in this run, so nothing here is a substitute for your mockup and field-test results.
- Adopted editions differ. The 2021 IBC's §1402.5 is "Water-resistive barriers", while the 2024 IBC restates it as "Vertical and lateral flame propagation". NFPA 285, NAFS, ASHRAE 90.1, and ASHRAE 160 editions also change by jurisdiction and specification. Every edition-sensitive claim above must be re-checked against the code your project actually cites.

## Status of values

- `verified`: the code provisions and thresholds quoted above (2021 IBC §1402.2, §1402.5, §1404.3, §2603.5.5; 2024 IBC §1402.5 restatement), ASHRAE 90.1-2022 §5.4.3.1.4 air-leakage limit, ASHRAE 160-2021, the titles of AAMA 508-21 and 509-22, ASTM E331-00(2023), ASTM E2357-25, AAMA 501.1-17, ASTM E2874/E2307 scopes, AAMA 2605 exposure, and NAFS performance classes.
- `inferred`: family-level behavior (e.g., that a drained rainscreen outperforms a face-sealed barrier in wet climates), the NFPA 285 edition referenced by the 2021 IBC, ASTM/FGIA edition suffixes not read in this run, and any figure not tied to a project test report.
- `blocked`: all project-specific thermal, water, fire, and acoustic results until the assembly drawings, specifications, and test or evaluation reports are available.

## Sources

- **Codes:** 2021 IBC §1402.2 (weather protection), §1402.5 (water-resistive barriers), §1404.3 and Table 1404.3(1) (vapor retarders), §2603.5.5 (foam plastic, vertical and lateral fire propagation); 2024 IBC §1402.5 (vertical and lateral flame propagation). ASHRAE 90.1-2022 §5.4.3.1 and §5.4.3.1.4; ASHRAE 160-2021.
- **Test methods and standards:** ASTM E331-00(2023), E547, E283, E330, E1105, E783, E2178, E2357-25, E2273, E2556, E96/E96M, C518, C177, C1363, E90, E413, E1332, E336, E84, E119, E2307, E2874, E1186, C1060, E779, E1827, E3158. AAMA 501.1-17, 501.2, 502, 503, 508-21, 509-22, 2605. AAMA/WDMA/CSA 101/I.S.2/A440 (NAFS). NFPA 285. NFRC 100, NFRC 200. ASCE 7-22 Chapter 30. TMS 402/602.
- **Assemblies:** none supplied; no named assembly plus evaluation report was provided, so no assembly performance value is claimed.

Research-only, not for final engineering sign-off. Licensed engineers must review and approve any design based on this research.
