# Plan: sealed-decoy-boundary

## Direction (five lines)

- **Question.** How does the sealed-case scorer decide that an answer followed
  a decoy, and which threat does it explicitly not check? For maintainers of
  the evaluation layer.
- **Claim.** A decoy is followed when its value appears outside a negation
  window; the scorer does not resolve identifiers.
- **World.** The Vitruvius repository at HEAD: `scripts/sealed-case.mjs`,
  `evals/sealed/cases.json`, `evals/sealed/README.md`, `scripts/redteam-matrix.mjs`.
- **Moments.** The `decoyOutcome` function with line anchors, and the
  `scholarly-fabricated-doi` not-run row.
- **Signature.** A recorded repository search showing where DOI resolution
  does and does not exist.

## Method

1. Read `scripts/sealed-case.mjs` end to end; anchor each behavior to a line.
2. Read the case data and the public boundary statement.
3. Search the repository for identifier-resolution code, so the absence claim
   names its scope and result.
4. Write the answer with an evidence table; mark the absence boundary.
