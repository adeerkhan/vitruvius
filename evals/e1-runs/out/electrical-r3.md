# Motor Drives and Power Systems — Grid-Tied Installation

**Scope:** The request supplies no installation. Voltage, frequency, motor rating, drive topology, grid interface, and jurisdiction are all absent, so nothing below describes *your* plant. It is a research frame that names what would govern once the basis exists.

## Voltage/frequency basis and governing standards (missing, not assumed)

| Input | Status |
|---|---|
| System voltage and frequency (400/230 V 50 Hz vs 480/277 V 60 Hz) | **missing** |
| Motor schedule (rating, duty, starts/hour, starting method) | **missing** |
| Drive topology and grid interface (export/non-export, PCC) | **missing** |
| Jurisdiction, code edition, utility tariff | **missing** |

The governing set, at title level only:

- **NEC (NFPA 70) Art. 430** — motors, motor circuits, controllers; **Art. 705** — interconnected sources
- **IEEE 1547** — DER interconnection; **IEEE 519** — harmonics at the PCC
- **IEC 61800-5-1** — drive safety; **IEC 61800-3** — drive EMC
- **NEMA MG 1** — motor ratings (US practice)

**Status:** existence confirmed at title level; **no clause text read**. Edition must be pinned to the AHJ and utility, so no clause-level requirement is asserted.

## Datasheet values vs inferred selection

- **Datasheet (required, not supplied):** motor nameplate FLA and service factor; drive input/output current, SCCR, filter data. Without these, drive and protection selection is **inferred**, not verified.
- **Inferred, not measured:** cable and protection sizing, altitude/ambient derating, dV/dt or sine-filter need on long leads, harmonic mitigation sizing. These follow from documents not provided and are left open.

## What binds a grid-tied drive

1. Drives are nonlinear loads; IEEE 519 compliance is judged at the PCC and agreed with the utility.
2. Grid-tied generation moves protection and performance onto IEEE 1547 and NEC 705 as locally adopted.

## Sources

Standards cited by title only — `blocked` for clause text. Datasheet values `blocked` (none supplied); selections marked `inferred`.

*Research only — not for final engineering sign-off.*

**To make this specific:** send the single-line diagram, motor schedule, drive model with datasheet, PCC definition, and jurisdiction.
