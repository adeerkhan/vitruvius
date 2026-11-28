# Pairwise research-quality evaluation

This evaluation asks whether Vitruvius produces a better engineering research
artifact than a plain prompt on the same question. It does not reuse the
citation-mechanics baseline scorer; it grades the report itself.

## Protocol

1. Pin the case, prompt, model, host, skill commit, rubric, and judge session.
2. Run both conditions in fresh isolated sessions. The plain-prompt condition
   receives no Vitruvius skill, rules, or references.
3. Remove author reasoning, condition labels, and provenance commentary from the
   judge's input. Randomize A/B order and record it.
4. A fresh judge scores both outputs on every axis in `rubric.json`, from 1 to 5,
   and writes a rationale naming the decisive difference.
5. Store both output hashes and the complete judge record. A preference without
   inspectable outputs is not a result.

## Axes

- correctness
- coverage
- read depth
- synthesis
- decision usefulness
- provenance
- overclaiming

The judge must prefer the output with the higher total score; equal totals are
a tie. The validator in `scripts/quality-eval-contract.mjs` checks the record,
hashes, axis set, score range, and preference arithmetic.

## Limits

- A pairwise preference is not engineering certification.
- Model and host variance remain material; publish denominators and residuals.
- A judge can be wrong. Keep the rationale and raw outputs for adversarial
  re-grading.
- Do not run a meta-analysis or claim statistical significance from a handful
  of cases.
