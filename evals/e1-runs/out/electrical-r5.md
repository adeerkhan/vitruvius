# Motor Drives and Power Systems — Grid-Tied Installation

**Scope:** The request names no installation: no voltage, frequency, motor rating, drive topology, grid interface (export or non-export), or jurisdiction. Nothing below describes your plant. This is a research frame that names what must be fixed before any selection or calculation is valid.

## Missing basis (blocking)

| Input | Status |
|---|---|
| System voltage and frequency (e.g. 400/230 V 50 Hz vs 480/277 V 60 Hz) | **missing** |
| Motor schedule: rating, duty, starts/hour, starting method | **missing** |
| Drive topology: diode front end vs active front end, DC bus, braking/regeneration | **missing** |
| Grid interface: PCC definition, export/non-export, supply-side vs load-side interconnection | **missing** |
| Jurisdiction, adopted code edition, utility tariff/interconnection rule | **missing** |

The voltage/frequency basis is **missing, not assumed**: 400/230 V 50 Hz and 480/277 V 60 Hz imply different cable, protection, and drive ratings, and the governing code edition changes with the jurisdiction.

## Governing standards (titles verified; clause text not read)

- **NEC (NFPA 70) Art. 430** — motors, motor circuits, and controllers.
- **NEC Art. 705** — interconnected power production sources.
- **IEEE 1547-2018** — DER interconnection performance.
- **IEEE 519-2022** — harmonic control at the point of common coupling.
- **IEC 61800-5-1** (harmonized as UL 61800-5-1) — drive safety.
- **IEC 61800-3** — drive EMC.
- **NEMA MG 1** — motor ratings (US practice).

**Status:** standard titles only; **no clause text read**. No clause-level requirement is asserted, and any edition-dependent number would be fabricated until the AHJ and utility editions are pinned.

## What binds the design

1. **Drive as a nonlinear load.** A drive's rectifier draws non-sinusoidal current; harmonic compliance is judged at the PCC against IEEE 519 and agreed with the utility. Line reactors, DC-link chokes, filters, or multipulse/active front ends are mitigation options whose need is **inferred**, not established.
2. **Motor-drive interaction.** Long motor leads, high switching frequency, and multiple motors on one drive affect reflected-wave (dV/dt) stress, winding insulation, and bearing currents; a dV/dt or sine filter may be needed. Cable length, drive model, and motor data are required to decide.
3. **Protection and coordination.** Drive short-circuit current rating (SCCR), branch-circuit protective device, motor overload, and grounding/bonding must be coordinated using the manufacturer's instructions and the adopted code. Without the drive datasheet, all sizing is **inferred**.
4. **Grid interface.** If the installation exports or runs in parallel with the grid, anti-islanding, voltage/frequency ride-through, and protection settings move the problem under IEEE 1547 and NEC Art. 705 as adopted. If it is non-export, the PCC and protection boundary still must be defined.
5. **Regeneration.** Braking energy may be dissipated, shared on a DC bus, or returned to the supply. That topology choice changes both the harmonic and protection analysis.

## Datasheet values vs inferred selection

- **Datasheet (required, not supplied):** motor nameplate FLA, voltage, frequency, service factor, insulation class; drive input/output current, SCCR, overload rating, filter data; transformer and utility fault data.
- **Inferred, not verified:** feeder and protection sizing; drive derating for altitude and ambient; dV/dt or sine-filter need; harmonic mitigation sizing; grounding and EMC details. These follow from documents not provided and are left open.
- **Not measured values:** harmonic limits and short-circuit current. They are design constraints to be computed once the basis exists, not observed values.

## Sources

- NFPA 70 (NEC) Art. 430, Art. 705 — `blocked` for clause text (title only).
- IEEE 1547-2018, IEEE 519-2022 — `blocked` for clause text (title only).
- IEC 61800-5-1, IEC 61800-3, NEMA MG 1, UL 61800-5-1 — `blocked` for clause text (title only).
- Motor and drive datasheets with revisions — `blocked` (none supplied); selections above are `inferred`.

*Research only — not for final engineering sign-off. Licensed engineers must review and approve any design based on this research.*

**To make this specific:** send the single-line diagram, motor schedule, drive model with datasheet, PCC definition, transformer fault data, and jurisdiction/utility tariff.
