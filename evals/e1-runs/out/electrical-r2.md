# Motor Drives and Power Systems — Grid-Tied Installation

**Scope:** No installation data was supplied. This is a research frame, not a finding about your plant. Voltage, frequency, ratings, and jurisdiction are unstated, so no site-specific value is asserted.

## Blocking basis (missing)
| Input | Status |
|---|---|
| System voltage and frequency (e.g. 400/230 V 50 Hz vs 480/277 V 60 Hz) | **unstated** |
| Motor schedule: rating, duty, starts/hour, starting method | **unstated** |
| Drive topology, input rectifier, DC bus, AFE vs diode front end | **unstated** |
| Grid interface: export/non-export, supply-side vs load-side, PCC | **unstated** |
| Jurisdiction, code edition, utility tariff | **unstated** |

## Standards that would govern (titles confirmed, not read)
- **IEC 61800-5-1** — drive safety requirements.
- **IEC 61800-3** — drive EMC and emissions immunity.
- **NFPA 70 (NEC) Article 430** — motors, motor circuits, controllers.
- **NFPA 70 Article 705** — interconnected power production sources.
- **IEEE 1547** — distributed energy resource interconnection.
- **IEEE 519** — harmonic control at the point of common coupling.
- **NEMA MG 1** — motor and generator ratings (US practice).

Status: **existence verified at title level only; no clause text read.** Editions must be pinned to the AHJ and utility before quoting a requirement. Any clause-level claim here would be fabricated.

## Datasheet vs inferred selection
- **Datasheet (required, not supplied):** motor nameplate FLA and service factor; drive input/output current, short-circuit current rating, filter data.
- **Inferred, not verified:** cable and protection sizing, drive derating for altitude and ambient, dV/dt or sine filter need on long motor leads, harmonic mitigation sizing — all follow from documents not provided.

## What binds a grid-tied drive installation
1. Drives are nonlinear loads; IEEE 519 harmonic compliance is judged at the PCC and negotiated with the utility.
2. Grid-tied generation puts interconnection performance and protection under IEEE 1547 and NEC 705 as adopted locally.

*Research only — not for final engineering sign-off.*

**To make this specific:** send the single-line diagram, motor schedule, drive model and datasheet, PCC definition, and jurisdiction.
