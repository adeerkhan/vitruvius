# What is a resistance factor?

**One sentence:** A resistance factor is a number less than one that you multiply by a structure's calculated strength, so you only count on part of the strength the math says you have.

## The big idea

Engineering formulas give you a strength number — "this beam can carry 100 kN." That number is an estimate. Steel varies from mill to mill, welds are imperfect, dimensions drift.

The resistance factor (symbol **φ**, "phi") is how codes say: *don't trust that estimate completely.* You design with **φ × calculated strength**. If φ is 0.90, you get credit for 90% of what you computed.

## How it works

Design compares two things:

- **Demand** — load effects, multiplied *up* by load factors (greater than 1) for heavy loads and load uncertainty.
- **Capacity** — calculated strength, multiplied *down* by the resistance factor for material and construction uncertainty.

The requirement is **φR ≥ required strength**. Together they keep failure unlikely without overbuilding.

Typical values run from about 0.65 to 0.90 depending on material and failure mode. Ductile, forgiving failures get higher values; brittle or sudden failures get lower ones.

## Why it matters

Drop the factor and you design a structure only as reliable as your most optimistic assumption. Raise it carelessly and you pay for steel and concrete you don't need.

## What to be skeptical of

The factor is not a guarantee. It assumes the calculation model is right, the material meets specification, and the member fails in the mode you designed for. It does not cover a wrong analysis, an unanticipated load, or a detail that changes the failure mode. Factors also differ between codes — never mix a φ from one standard with a check from another.

## If you remember 3 things

1. φ < 1: you count on less strength than you calculated.
2. Load factors push demand up; resistance factors pull capacity down.
3. A lower φ means the failure mode is less predictable or more dangerous.

*Research-only explanation, not for final engineering sign-off.*
